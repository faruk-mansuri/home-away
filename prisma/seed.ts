// Fills an empty project with demo data: npx prisma db seed
// Safe to rerun: records have fixed ids, and existing ones are left untouched.
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { PrismaClient } from '@prisma/client';
import { createClient } from '@supabase/supabase-js';
import { amenities } from '../utils/amenities';
import { calculateTotals } from '../utils/calculateTotals';
import { guests, properties, reviews } from './seed-data';

const BUCKET = 'home-away';

const env = (name: string) => {
  const value = process.env[name];
  if (!value) throw new Error(`${name} is not set`);
  return value;
};

const db = new PrismaClient({ datasourceUrl: env('DIRECT_URL') });
const storage = createClient(env('SUPABASE_URL'), env('SUPABASE_KEY')).storage;

const ensureBucket = async () => {
  const { data, error } = await storage.listBuckets();
  if (error) throw error;
  const existing = data.find(({ name }) => name === BUCKET);
  if (existing && !existing.public) throw new Error(`Bucket ${BUCKET} must be public`);
  if (existing) return;
  const created = await storage.createBucket(BUCKET, { public: true });
  if (created.error) throw created.error;
};

const uploadImage = async (name: string) => {
  const file = await readFile(path.join(env('SEED_IMAGES_DIR'), name));
  const { error } = await storage.from(BUCKET).upload(name, file, {
    contentType: 'image/jpeg',
    cacheControl: '3600',
    upsert: true,
  });
  if (error) throw error;
  return storage.from(BUCKET).getPublicUrl(name).data.publicUrl;
};

type ClerkUser = {
  id: string;
  first_name: string | null;
  last_name: string | null;
  username: string | null;
  image_url: string | null;
  email_addresses: { email_address: string }[];
  private_metadata: { hasProfile?: boolean };
};

// Clerk remembers hasProfile, so users missing from the database could neither
// use the app nor create a profile again.
const restoreClerkProfiles = async () => {
  const response = await fetch('https://api.clerk.com/v1/users?limit=500', {
    headers: { Authorization: `Bearer ${env('CLERK_SECRET_KEY')}` },
  });
  if (!response.ok) throw new Error(`Clerk returned ${response.status}`);
  const users = ((await response.json()) as ClerkUser[]).filter(
    (user) => user.private_metadata.hasProfile
  );
  for (const user of users) {
    const firstName = user.first_name || 'Guest';
    const lastName = user.last_name || 'User';
    await db.profile.upsert({
      where: { clerkId: user.id },
      update: {},
      create: {
        clerkId: user.id,
        firstName,
        lastName,
        username: user.username || `${firstName}_${lastName}`.toLowerCase(),
        email: user.email_addresses[0]?.email_address ?? '',
        profileImage: user.image_url ?? '',
      },
    });
  }
};

const daysFromToday = (days: number) => {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  date.setDate(date.getDate() + days);
  return date;
};

const main = async () => {
  const ownerId = env('ADMIN_USER_ID');
  await ensureBucket();
  await restoreClerkProfiles();
  await db.profile.findUniqueOrThrow({ where: { clerkId: ownerId } });

  for (const { avatar, ...guest } of guests) {
    const profileImage = await uploadImage(avatar);
    await db.profile.upsert({
      where: { clerkId: guest.clerkId },
      update: {},
      create: { ...guest, profileImage },
    });
  }

  const images = await Promise.all(properties.map(({ image }) => uploadImage(image)));

  for (const [index, { amenities: selected, ...listing }] of properties.entries()) {
    const unknown = selected.filter((name) => !amenities.some((a) => a.name === name));
    if (unknown.length) throw new Error(`Unknown amenities: ${unknown.join(', ')}`);

    const id = `seed-property-${index + 1}`;
    await db.property.upsert({
      where: { id },
      update: {},
      create: {
        ...listing,
        id,
        image: images[index],
        profileId: ownerId,
        amenities: JSON.stringify(
          amenities.map(({ name }) => ({ name, selected: selected.includes(name) }))
        ),
      },
    });

    const guest = guests[index % guests.length];
    const seedId = `seed-${index + 1}`;
    const relation = { profileId: guest.clerkId, propertyId: id };

    await db.review.upsert({
      where: { id: seedId },
      update: {},
      create: { id: seedId, ...relation, ...reviews[index % reviews.length] },
    });

    if (index % 3 === 0) {
      await db.favorite.upsert({
        where: { id: seedId },
        update: {},
        create: { id: seedId, ...relation },
      });
    }

    // Paid stays spread over the last five months feed the admin chart; every
    // fifth one is upcoming.
    if (index % 2 === 0) {
      const bookedDaysAgo = 5 + index * 6;
      const start = index % 5 === 0 ? 14 + index : 7 - bookedDaysAgo;
      const checkIn = daysFromToday(start);
      const checkOut = daysFromToday(start + 2 + (index % 4));
      const { totalNights, orderTotal } = calculateTotals({ checkIn, checkOut, price: listing.price });
      await db.booking.upsert({
        where: { id: seedId },
        update: {},
        create: {
          id: seedId,
          ...relation,
          checkIn,
          checkOut,
          totalNights,
          orderTotal: Math.round(orderTotal),
          paymentStatus: true,
          createdAt: daysFromToday(-bookedDaysAgo),
        },
      });
    }
  }

  console.log({
    profiles: await db.profile.count(),
    properties: await db.property.count(),
    reviews: await db.review.count(),
    favorites: await db.favorite.count(),
    bookings: await db.booking.count(),
  });
};

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => db.$disconnect());
