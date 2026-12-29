-- Run after `prisma db push` on a new Supabase project:
--   npx prisma db execute --file prisma/enable-rls.sql --schema prisma/schema.prisma
-- With no policies this blocks Supabase's public Data API. Prisma connects as
-- the table owner, so the app is unaffected.
ALTER TABLE "Profile" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Property" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Favorite" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Review" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Booking" ENABLE ROW LEVEL SECURITY;
