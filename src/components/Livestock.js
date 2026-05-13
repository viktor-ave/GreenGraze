import ProductCatalog from './ProductCatalog';

const products = [
  {
    name: 'Friesian Dairy Heifer',
    slug: 'fresian-heifer',
    gallery: ['fresian-heifer', 'fresian-heifer-2', 'fresian-heifer-3'],
    fallback: '/fresian-heifer.jpg',
    category: 'Dairy Heifer',
    price: 'KSh 185,000',
    offer: '13% off',
    delivery: 'Free delivery within Kiambu County.',
    description:
      'A well-grown Friesian heifer selected for dairy farmers who want strong milk genetics, good body frame, and a clean start for a productive herd.',
    specs: [
      { label: 'Age', value: '18-24 months' },
      { label: 'Weight', value: '320-420 kg' },
      { label: 'Milk', value: 'Up to 70L per day at peak' },
      { label: 'Stage', value: 'Served or ready to serve' },
    ],
  },
  {
    name: 'Friesian-Sahiwal Cross Heifer',
    slug: 'friesian-sahiwal',
    gallery: [
      'friesian-sahiwal',
      'friesian-sahiwal-2',
      'friesian-sahiwal-3',
    ],
    fallback: '/friesian-sahiwal.jpg',
    category: 'Dairy Heifer',
    price: 'KSh 168,000',
    delivery: 'Free delivery within Kiambu County.',
    description:
      'A practical dairy cross for Kenyan conditions, combining Friesian milk potential with Sahiwal heat tolerance and easier management.',
    specs: [
      { label: 'Age', value: '20-28 months' },
      { label: 'Weight', value: '340-440 kg' },
      { label: 'Milk', value: '45-60L per day at peak' },
      { label: 'Care', value: 'Pasture plus dairy meal' },
    ],
  },
  {
    name: 'Ayrshire Dairy Heifer',
    slug: 'ayrshire-dairy-heifer',
    gallery: [
      'ayrshire-dairy-heifer',
      'ayrshire-dairy-heifer-2',
      'ayrshire-dairy-heifer-3',
    ],
    fallback: '/ayrshire-dairy-heifer.jpg',
    category: 'Dairy Heifer',
    price: 'KSh 155,000',
    offer: '13% off',
    delivery: 'Free delivery within Kiambu County.',
    description:
      'A balanced dairy heifer known for steady milk production, manageable size, and good feed conversion for small and mid-sized farms.',
    specs: [
      { label: 'Age', value: '18-26 months' },
      { label: 'Weight', value: '300-390 kg' },
      { label: 'Milk', value: '35-50L per day at peak' },
      { label: 'Trait', value: 'Steady dairy output' },
    ],
  },
  {
    name: 'Jersey Dairy Heifer',
    slug: 'jersey-dairy-heifer',
    gallery: [
      'jersey-dairy-heifer',
      'jersey-dairy-heifer-2',
      'jersey-dairy-heifer-3',
    ],
    fallback: '/jersey-dairy-heifer.jpg',
    category: 'Dairy Heifer',
    price: 'KSh 145,000',
    delivery: 'Free delivery within Kiambu County.',
    description:
      'A gentle Jersey heifer suited for farms that value rich milk, smaller body size, and efficient feeding in a managed dairy setup.',
    specs: [
      { label: 'Age', value: '18-24 months' },
      { label: 'Weight', value: '260-340 kg' },
      { label: 'Milk', value: '25-38L per day at peak' },
      { label: 'Trait', value: 'High butterfat milk' },
    ],
  },
  {
    name: 'In-Calf Friesian Cow',
    slug: 'in-calf-friesian',
    gallery: ['in-calf-friesian', 'in-calf-friesian-2', 'in-calf-friesian-3'],
    fallback: '/in-calf-friesian.avif',
    category: 'Dairy Cow',
    price: 'KSh 245,000',
    delivery: 'Free delivery within Kiambu County.',
    description:
      'A mature Friesian dairy cow for farmers who want a quicker path to milk production. Selected for udder health, body condition, and calm handling.',
    specs: [
      { label: 'Age', value: '3-5 years' },
      { label: 'Weight', value: '480-620 kg' },
      { label: 'Milk', value: 'Up to 70L per day at peak' },
      { label: 'Stage', value: 'In-calf' },
    ],
  },
  {
    name: 'Kenyan Boran Breeding Cow',
    slug: 'boran-cow-1',
    gallery: ['boran-cow-1', 'boran-cow-2', 'boran-cow-3'],
    fallback: '/boran-cow-1.jpg',
    category: 'Hardy Cattle',
    price: 'KSh 165,000',
    delivery: 'Free delivery within Kiambu County.',
    description:
      'A secondary GreenGraze option for farmers who still want hardy Kenyan cattle genetics for resilience, breeding strength, and mixed grazing systems.',
    specs: [
      { label: 'Age', value: '30 months' },
      { label: 'Weight', value: '420-480 kg' },
      { label: 'Output', value: 'Breeding stock' },
      { label: 'Origin', value: 'Kenyan Boran line' },
    ],
  },
  {
    name: 'East African Zebu Heifer',
    slug: 'east-african-zebu-heifer',
    gallery: [
      'east-african-zebu-heifer',
      'east-african-zebu-heifer-2',
      'east-african-zebu-heifer-3',
    ],
    fallback: '/east-african-zebu-heifer.jpg',
    category: 'Hardy Cattle',
    price: 'KSh 92,000',
    offer: '13% off',
    delivery: 'Free delivery within Kiambu County.',
    description:
      'A compact heifer kept as a limited hardy-breed option for low-input systems and farmers who value disease tolerance and thriftiness.',
    specs: [
      { label: 'Age', value: '20 months' },
      { label: 'Weight', value: '230-280 kg' },
      { label: 'Output', value: 'Breeding and light dairy' },
      { label: 'Temperament', value: 'Alert and manageable' },
    ],
  },
  {
    name: 'Beef Cuts',
    slug: 'beef-cuts',
    gallery: ['beef-cuts', 'beef-cuts-2', 'beef-cuts-3'],
    fallback: '/beef-cuts.jpg',
    category: 'Farm Meat',
    price: 'KSh 720 / kg',
    delivery: 'Only offered within a 100 km radius.',
    description:
      'Fresh beef portions prepared from well-fed GreenGraze cattle. Packed cleanly for home kitchens, butcheries, and small eateries within our delivery zone.',
    specs: [
      { label: 'Pack', value: '1 kg minimum' },
      { label: 'Weight', value: 'Custom order' },
      { label: 'Freshness', value: 'Same-day handling' },
      { label: 'Radius', value: '100 km only' },
    ],
  },
  {
    name: 'Chicken Meat',
    slug: 'chicken-meat',
    gallery: ['chicken-meat', 'chicken-meat-2', 'chicken-meat-3'],
    fallback: '/chicken-meat.jpg',
    category: 'Farm Meat',
    price: 'KSh 680 / bird',
    delivery: 'Only offered within a 100 km radius.',
    description:
      'Clean, farm-raised chicken meat from active birds with familiar Kenyan flavor. Available as whole birds or portioned orders.',
    specs: [
      { label: 'Age', value: '18-24 weeks' },
      { label: 'Weight', value: '1.6-2.4 kg' },
      { label: 'Prep', value: 'Whole or portioned' },
      { label: 'Radius', value: '100 km only' },
    ],
  },
  {
    name: 'Fresh Farm Milk',
    slug: 'fresh-farm-milk',
    gallery: ['fresh-farm-milk', 'fresh-farm-milk-2', 'fresh-farm-milk-3'],
    fallback: '/fresh-farm-milk.jpg',
    category: 'Dairy',
    price: 'KSh 95 / litre',
    delivery: 'Only offered within a 100 km radius.',
    description:
      'Fresh milk from managed dairy cows, chilled quickly and supplied to homes, cafes, and small shops on scheduled delivery days.',
    specs: [
      { label: 'Pack', value: '1L, 5L, 20L' },
      { label: 'Source', value: 'GreenGraze dairy herd' },
      { label: 'Handling', value: 'Chilled after milking' },
      { label: 'Radius', value: '100 km only' },
    ],
  },
  {
    name: 'Farm Eggs',
    slug: 'farm-eggs',
    gallery: ['farm-eggs', 'farm-eggs-2', 'farm-eggs-3'],
    fallback: '/farm-eggs.jpg',
    category: 'Poultry Produce',
    price: 'KSh 460 / tray',
    delivery: 'Only offered within a 100 km radius.',
    description:
      'Fresh eggs from active improved Kienyeji layers, sorted and packed for households, shops, and small food businesses.',
    specs: [
      { label: 'Pack', value: '30 eggs' },
      { label: 'Size', value: 'Mixed medium-large' },
      { label: 'Freshness', value: 'Collected daily' },
      { label: 'Radius', value: '100 km only' },
    ],
  },
  {
    name: 'Clean Wool',
    slug: 'clean-wool',
    gallery: ['clean-wool', 'clean-wool-2', 'clean-wool-3'],
    fallback: '/clean-wool.jpg',
    category: 'Sheep Product',
    price: 'KSh 380 / kg',
    delivery: 'Free delivery within Kiambu County.',
    description:
      'Sorted wool from carefully managed sheep, suitable for craft, learning projects, and small textile experiments.',
    specs: [
      { label: 'Pack', value: '1 kg minimum' },
      { label: 'Grade', value: 'Clean farm sort' },
      { label: 'Use', value: 'Craft and textile' },
      { label: 'Source', value: 'GreenGraze sheep' },
    ],
  },
  {
    name: 'Mutton Cuts',
    slug: 'mutton-cuts',
    gallery: ['mutton-cuts', 'mutton-cuts-2', 'mutton-cuts-3'],
    fallback: '/mutton-cuts.jpg',
    category: 'Farm Meat',
    price: 'KSh 820 / kg',
    delivery: 'Only offered within a 100 km radius.',
    description:
      'Flavorful mutton from hardy Red Maasai sheep, prepared for families, restaurants, and special-order cooking.',
    specs: [
      { label: 'Pack', value: '1 kg minimum' },
      { label: 'Weight', value: 'Custom order' },
      { label: 'Prep', value: 'Mixed cuts' },
      { label: 'Radius', value: '100 km only' },
    ],
  },
  {
    name: 'Australian Napier Grass',
    slug: 'austarlian-napier-grass',
    gallery: [
      'austarlian-napier-grass',
      'austarlian-napier-grass-2',
      'austarlian-napier-grass-3',
    ],
    fallback: '/austarlian-napier-grass.webp',
    category: 'Fodder',
    price: 'KSh 450 / bundle',
    offer: '13% off',
    delivery: 'Free delivery within Kiambu County.',
    description:
      'High-yield Australian Napier grass cuttings for dairy feeding programs. A strong option for farmers building reliable fodder plots around a milk herd.',
    specs: [
      { label: 'Pack', value: '50 cuttings' },
      { label: 'Use', value: 'Fodder establishment' },
      { label: 'Growth', value: 'Fast regrowth' },
      { label: 'Origin', value: 'Australian Napier' },
    ],
  },
];

function Livestock({ onAddToCart }) {
  return (
    <ProductCatalog
      id="livestock"
      eyebrow="Livestock And Farm Produce"
      title="Healthy breeds, fresh animal products, and reliable fodder."
      intro="GreenGraze mainly specialises in dairy cattle: Friesian heifers, in-calf dairy cows, and practical dairy crosses for Kenyan farms. We still keep a few hardy cattle options plus fresh milk, eggs, meat, and fodder support for nearby customers."
      products={products}
      onAddToCart={onAddToCart}
    />
  );
}

export default Livestock;
