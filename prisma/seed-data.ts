// Sample listings for local/demo use. Prices are multiples of 20 so that the
// 15% fees in calculateTotals always give a whole orderTotal (an Int column).

// Names must come from `amenities` in utils/amenities.ts: the edit form looks
// each one up there and crashes on anything else.
const BASICS = ['VIP parking for squirrels', 'private bathroom (bushes nearby)', 'hot shower (sun required)', 'bed linens (leaves)', 'towels (more leaves)', 'natural heating (bring a coat)'];
const OUTDOOR = ['self-lighting fire pit', 'bbq grill with a masterchef diploma', 'outdoor furniture (tree stumps)', 'picnic table (yet another tree stump)'];
const OFF_GRID = ['solar power (daylight)', 'water supply (river a mile away)', 'lanterns (fireflies)', 'cool box (hole in the ground)', 'cooking utensils (sticks and stones)'];

export type SeedProperty = {
  image: string;
  name: string;
  tagline: string;
  category: string;
  country: string;
  price: number;
  guests: number;
  bedrooms: number;
  beds: number;
  baths: number;
  amenities: string[];
  description: string;
};

const property = (
  image: string,
  name: string,
  tagline: string,
  category: string,
  country: string,
  price: number,
  [guests, bedrooms, beds, baths]: [number, number, number, number],
  amenities: string[],
  description: string
): SeedProperty => ({
  image, name, tagline, category, country, price, guests, bedrooms, beds, baths, amenities, description,
});

export const properties: SeedProperty[] = [
  property('1752310859384-home-1.jpg', 'Dune Thatch House', 'Thatched hideaway in the coastal dunes', 'cottage', 'DK', 180, [6, 3, 4, 2], [...BASICS, 'self-lighting fire pit'],
    'A thatched house tucked low into the dunes. Watch the evening clouds roll in from the grass, then settle down behind glowing windows for a quiet night.'),
  property('1752405619084-home-6.jpg', 'Coral Balcony Residence', 'Sunny balconies above the palms', 'warehouse', 'IN', 120, [4, 2, 2, 2], [...BASICS, 'air conditioning (breeze from the west)', 'kitchenette (aka fire pit)'],
    'A bright apartment in a coral-coloured building with wide balconies and palm trees outside. Enjoy morning coffee in the sun and easy access to the city.'),
  property('1752405802171-home-2.jpg', 'Maple Lane Cottage', 'White picket fence and autumn leaves', 'cottage', 'CA', 160, [5, 3, 3, 1], [...BASICS, 'kitchenette (aka fire pit)', 'outdoor furniture (tree stumps)'],
    'A classic white cottage with a red front door, a picket fence and tall maples. It is especially lovely in autumn, when the whole garden turns gold.'),
  property('1752406424111-home-5.jpg', 'Whitewashed Thatch Cottage', 'A storybook roof beneath the pines', 'magic', 'DE', 140, [4, 2, 2, 1], [...BASICS, 'kitchenette (aka fire pit)'],
    'A whitewashed cottage with a rounded thatched roof, hidden among old pines. The rooms are simple and calm, and the shady garden is perfect for reading.'),
  property('1752406608417-home-7.jpg', 'Palm Court Villa', 'Grand arches on a palm-lined square', 'lodge', 'ES', 260, [8, 4, 5, 3], [...BASICS, 'air conditioning (breeze from the west)', 'outdoor furniture (tree stumps)'],
    'An elegant villa with curved balconies overlooking a palm-lined square. There is plenty of room for families, with cafes and the seafront a short walk away.'),
  property('1752406746348-home-10.jpg', 'Bayview Farmhouse', 'Green fields right down to the water', 'cottage', 'CA', 140, [5, 3, 3, 1], [...BASICS, 'bbq grill with a masterchef diploma', 'picnic table (yet another tree stump)'],
    'A small white farmhouse standing alone between green fields and a wide blue bay. Come for the sea air, the long walks and the complete quiet.'),
  property('1752490556834-home-11.jpg', 'Lakeside Mirror Lodge', 'Forest lodge on a glassy lake', 'lodge', 'AT', 300, [10, 5, 7, 4], [...BASICS, ...OUTDOOR],
    'A red-roofed lodge at the edge of a still mountain lake, with deep forest behind it. Take a boat out early to see the whole house reflected in the water.'),
  property('1752490788479-home-12.jpg', 'Black Forest Farmstead', 'Timber farmhouse in a quiet valley', 'lodge', 'DE', 200, [8, 4, 6, 2], [...BASICS, 'self-lighting fire pit', 'picnic table (yet another tree stump)'],
    'A traditional dark-timber farmhouse in a narrow, wooded valley. Hiking trails start at the door, and the large kitchen is made for long group dinners.'),
  property('1752491101930-home-13.jpg', 'Golden Hour Stone House', 'Warm stone walls and a shady lawn', 'cottage', 'GR', 120, [4, 2, 2, 1], [...BASICS, 'outdoor furniture (tree stumps)'],
    'A single-storey stone house with a terracotta roof that glows in the late afternoon. The lawn is shaded by mature trees and stays cool through summer.'),
  property('1752491574037-home-14.jpg', 'Hammock Creek Cabin', 'Log cabin with a hammock in the trees', 'cabin', 'US', 160, [6, 3, 4, 2], [...BASICS, ...OUTDOOR, 'hammock (two trees and a rope)'],
    'A roomy log cabin with a big front porch and a hammock strung between the trees. Spend the day by the creek and the evening around the fire pit.'),
  property('1752491720076-home-15.jpg', 'Dolomite Meadow Chalet', 'Alpine chalet below dramatic peaks', 'lodge', 'IT', 280, [8, 4, 5, 3], [...BASICS, 'outdoor furniture (tree stumps)'],
    'A mountain chalet in a green clearing, surrounded by pine forest with jagged peaks above. Hike in summer, ski in winter and enjoy the view all year.'),
  property('1752498195630-home-16.jpg', 'Snowline Chalet', 'Cosy timber chalet in deep snow', 'cabin', 'CH', 320, [8, 4, 5, 2], [...BASICS, 'kitchenette (aka fire pit)', 'cooking utensils (sticks and stones)'],
    'A warm timber chalet on a snowy hillside among the fir trees. Leave your boots at the door, light the stove and watch the snow fall from the balcony.'),
  property('1752498334067-home-17.jpg', 'Whispering Woods Tent', 'Canvas glamping with a wooden deck', 'tent', 'CA', 80, [2, 1, 1, 1], [...OFF_GRID, 'self-lighting fire pit', 'bed linens (leaves)', 'towels (more leaves)'],
    'A canvas safari tent with a real front door and a raised wooden deck. You get a proper bed, a wood stove and nothing around you but tall green trees.'),
  property('1752498484175-home-18.jpg', 'Lily Pond Retreat', 'Peaceful pavilion beside a lily pond', 'tiny', 'TH', 100, [2, 1, 1, 1], ['private bathroom (bushes nearby)', 'hot shower (sun required)', 'bed linens (leaves)', 'towels (more leaves)', 'air conditioning (breeze from the west)', 'outdoor furniture (tree stumps)'],
    'A simple wooden pavilion beside a pond full of water lilies. Tropical gardens wrap around the deck, and the only sounds are frogs, birds and light rain.'),
  property('1752498696060-home-19.jpg', 'Five Gables Turf Houses', 'Turf-roofed houses from another age', 'magic', 'IS', 240, [10, 5, 8, 2], [...BASICS, 'kitchenette (aka fire pit)', 'lanterns (fireflies)'],
    'A row of five small white houses with turf roofs, set against a wild hillside. Stay together as a group, and look for northern lights on clear nights.'),
  property('1752498864324-home-20.jpg', 'Red Roof Tiny Cabin', 'Small cabin with glowing windows', 'tiny', 'NO', 100, [2, 1, 1, 1], [...BASICS, 'kitchenette (aka fire pit)'],
    'A compact wooden cabin with a bright red roof and a view over the water. It has everything two people need for a slow weekend, and not much more.'),
  property('1752498864324-home-21.jpg', 'Milky Way Caravan', 'Vintage caravan under huge dark skies', 'caravan', 'US', 80, [2, 1, 1, 1], [...OFF_GRID, 'self-lighting fire pit', 'bed linens (leaves)'],
    'A vintage caravan parked far from any town, where the stars are astonishing. Bring a blanket, turn off the lights and see the Milky Way from your step.'),
  property('1752499491419-home-22.jpg', 'Desert Silver Airstream', 'Retro trailer in the open desert', 'airstream', 'US', 100, [3, 1, 2, 1], [...OFF_GRID, 'air conditioning (breeze from the west)', 'outdoor furniture (tree stumps)'],
    'A polished retro trailer surrounded by scrubland and low hills. Mornings are cool and golden, and evenings are for grilling outside as the desert goes quiet.'),
  property('1752502202868-home-24.jpg', 'Canal Garden House', 'White walls and calm water', 'magic', 'CN', 180, [4, 2, 2, 2], [...BASICS, 'air conditioning (breeze from the west)'],
    'A traditional canal-side house behind a white wall with a rippling tiled roof. Inside are quiet courtyards, and outside are old lanes, bridges and tea houses.'),
  property('1752502496242-home-25.jpg', 'The 1914 Building', 'City apartment in a historic landmark', 'warehouse', 'DK', 220, [5, 2, 3, 2], [...BASICS, 'kitchenette (aka fire pit)'],
    'A light-filled apartment in a pale historic building dated 1914 on its own facade. High ceilings and tall windows inside, with the city just outside the door.'),
  property('1752502843074-home-26.jpg', 'Arctic Shore House', 'Little red-roofed house by the sea', 'cottage', 'IS', 200, [4, 2, 3, 1], [...BASICS, 'kitchenette (aka fire pit)'],
    'A lonely white house with a red roof on a snowy shoreline. Watch the weather change over the sea, and warm up afterwards with something hot in the kitchen.'),
  property('1752503016530-home-27.jpg', 'Pink Dusk Winter House', 'Snowy evenings and pastel skies', 'cottage', 'NO', 180, [6, 3, 4, 2], [...BASICS, 'cooking utensils (sticks and stones)'],
    'A tall white wooden house in deep snow, where winter sunsets turn the whole sky pink. The enclosed porch is the best seat for it, with a hot drink in hand.'),
  property('1752505956057-home-30.jpg', 'Boulder Basin Camper Van', 'Go-anywhere van among the boulders', 'caravan', 'US', 120, [2, 1, 1, 1], [...OFF_GRID, 'bed linens (leaves)', 'outdoor furniture (tree stumps)'],
    'A fully equipped off-road camper van with mountain views in every direction. It has a comfortable bed, a compact kitchen and enough solar power for days away.'),
  property('1752506045142-home-29.jpg', 'Forest Floor Airstream', 'Silver trailer lost in the woods', 'airstream', 'US', 100, [2, 1, 1, 1], [...OFF_GRID, 'self-lighting fire pit', 'hammock (two trees and a rope)'],
    'A classic silver trailer in the middle of a dense, mossy forest. Light filters through the leaves all day, and a small stream runs just below the site.'),
  property('1752506444804-home-32.jpeg', 'Black Container Studio', 'Modern container home with outdoor bath', 'container', 'AU', 220, [2, 1, 1, 1], [...BASICS, 'kitchenette (aka fire pit)', 'air conditioning (breeze from the west)', 'self-lighting fire pit'],
    'A sleek black container home with full-height glass and a bathtub set outside in the gravel garden. Soak under the open sky, then warm up by the fire.'),
  property('1752515277256-home-32.jpg', 'Firefly Lake Cabin', 'Glowing cabin reflected in the water', 'cabin', 'FI', 180, [4, 2, 2, 1], [...BASICS, 'lanterns (fireflies)', 'outdoor furniture (tree stumps)'],
    'A lakeside cabin trimmed with warm lights that shimmer on the dark water. Swim from the deck in summer, or stay in by the stove when the evenings turn cold.'),
];

export const guests = [
  { clerkId: 'seed-guest-1', firstName: 'Alex', lastName: 'Rivers', username: 'alex_rivers', email: 'alex.rivers@example.com', avatar: '1752200596401-user-1.jpg' },
  { clerkId: 'seed-guest-2', firstName: 'Robin', lastName: 'Hale', username: 'robin_hale', email: 'robin.hale@example.com', avatar: '1752217580351-user-2.jpg' },
];

export const reviews = [
  { rating: 5, comment: 'Even better than the photos. We would happily come back for a longer stay.' },
  { rating: 4, comment: 'Lovely, quiet place with everything we needed. Check-in was quick and easy.' },
  { rating: 5, comment: 'Beautiful setting and very comfortable beds. The perfect weekend away.' },
  { rating: 3, comment: 'Great location, although it was a little chilly at night. Bring warm layers.' },
  { rating: 4, comment: 'Clean, well equipped and full of character. We only wish we had stayed longer.' },
];
