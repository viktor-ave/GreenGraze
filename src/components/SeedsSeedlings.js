import ProductCatalog from './ProductCatalog';

const seedlingTrayImage =
  'https://cdn.pixabay.com/photo/2015/10/20/10/12/seedlings-997578_1280.jpg';
const tomatoSeedlingImage =
  'https://cdn.pixabay.com/photo/2020/12/19/05/16/tomato-5843614_1280.jpg';
const avocadoSeedlingImage =
  'https://cdn.pixabay.com/photo/2021/04/24/11/17/avocado-6203900_1280.jpg';
const strawberrySeedlingImage =
  'https://cdn.pixabay.com/photo/2023/07/14/11/08/strawberry-8126796_1280.jpg';
const strawberryPlantImage =
  'https://cdn.pixabay.com/photo/2017/08/30/10/14/strawberry-2696658_1280.jpg';
const strawberryGardenImage =
  'https://cdn.pixabay.com/photo/2022/08/22/16/17/strawberry-7400726_1280.jpg';

const products = [
  {
    name: 'Sukuma Wiki Seedlings',
    slug: 'sukuma-seedlings',
    gallery: ['sukuma-seedlings', 'sukuma-seedlings-2', 'sukuma-seedlings-3'],
    fallback: '/slide_2.webp',
    imageSources: [seedlingTrayImage, '/slide_2.webp'],
    gallerySources: [[seedlingTrayImage], [tomatoSeedlingImage], [seedlingTrayImage]],
    category: 'Vegetable Seedlings',
    price: 'KSh 6 / seedling',
    offer: '13% off',
    delivery: 'Free delivery within Kiambu County.',
    description:
      'Strong sukuma wiki seedlings hardened for transplanting into kitchen gardens, school plots, and commercial beds.',
    specs: [
      { label: 'Age', value: '4-5 weeks' },
      { label: 'Pack', value: '50 minimum' },
      { label: 'Ready', value: 'Transplant stage' },
    ],
  },
  {
    name: 'Tomato Seedlings',
    slug: 'tomato-seedlings',
    gallery: ['tomato-seedlings', 'tomato-seedlings-2', 'tomato-seedlings-3'],
    fallback: '/slide_7.jpg',
    imageSources: [tomatoSeedlingImage, '/slide_7.jpg'],
    gallerySources: [[tomatoSeedlingImage], [seedlingTrayImage], [tomatoSeedlingImage]],
    category: 'Vegetable Seedlings',
    price: 'KSh 18 / seedling',
    delivery: 'Free delivery within Kiambu County.',
    description:
      'Healthy tomato seedlings raised for strong early growth, suitable for open field or protected growing depending on variety.',
    specs: [
      { label: 'Age', value: '5-6 weeks' },
      { label: 'Pack', value: '25 minimum' },
      { label: 'Type', value: 'Fresh market tomato' },
    ],
  },
  {
    name: 'Hass Avocado Seedlings',
    slug: 'hass-avocado-seedlings',
    gallery: ['hass-avocado-seedlings', 'hass-avocado-seedlings-2', 'hass-avocado-seedlings-3'],
    fallback: '/slide_5.webp',
    imageSources: [avocadoSeedlingImage, '/slide_5.webp'],
    gallerySources: [[avocadoSeedlingImage], [seedlingTrayImage], [avocadoSeedlingImage]],
    category: 'Fruit Seedlings',
    price: 'KSh 280 / seedling',
    offer: '13% off',
    delivery: 'Free delivery within Kiambu County.',
    description:
      'Grafted Hass avocado seedlings for long-term orchard planting, supplied with basic planting and early care guidance.',
    specs: [
      { label: 'Age', value: '6-9 months' },
      { label: 'Height', value: '45-75 cm' },
      { label: 'Type', value: 'Grafted Hass' },
    ],
  },
  {
    name: 'Mango Seedlings',
    slug: 'mango-seedlings',
    gallery: ['mango-seedlings', 'mango-seedlings-2', 'mango-seedlings-3'],
    fallback: '/slide_5.webp',
    imageSources: [seedlingTrayImage, '/slide_5.webp'],
    gallerySources: [[seedlingTrayImage], [avocadoSeedlingImage], [seedlingTrayImage]],
    category: 'Fruit Seedlings',
    price: 'KSh 220 / seedling',
    delivery: 'Free delivery within Kiambu County.',
    description:
      'Grafted mango seedlings for homesteads and orchard starts, selected from reliable fruiting lines.',
    specs: [
      { label: 'Age', value: '6-8 months' },
      { label: 'Height', value: '50-80 cm' },
      { label: 'Type', value: 'Apple and Kent mango' },
    ],
  },
  {
    name: 'KARI Improved Kienyeji Chicks',
    slug: 'kari-chicks',
    gallery: ['kari-chicks', 'kari-chicks-2', 'kari-chicks-3'],
    fallback: '/slide_5.webp',
    imageSources: ['/slide_5.webp'],
    gallerySources: [['/slide_5.webp'], ['/farm-eggs.jpg'], ['/slide_5.webp']],
    category: 'Poultry Starter',
    price: 'KSh 180 / chick',
    delivery: 'Free delivery within Kiambu County.',
    description:
      'Improved Kienyeji chicks for farmers starting egg, meat, or dual-purpose backyard poultry projects.',
    specs: [
      { label: 'Age', value: '1-4 weeks' },
      { label: 'Pack', value: '20 minimum' },
      { label: 'Use', value: 'Dual-purpose poultry' },
    ],
  },
  {
    name: 'Australian Napier Cuttings',
    slug: 'napier-cuttings',
    gallery: ['napier-cuttings', 'napier-cuttings-2', 'napier-cuttings-3'],
    fallback: '/slide_2.webp',
    imageSources: [seedlingTrayImage, '/slide_2.webp'],
    gallerySources: [[seedlingTrayImage], ['/austarlian-napier-grass.webp'], [seedlingTrayImage]],
    category: 'Fodder Seedlings',
    price: 'KSh 450 / 50 cuttings',
    offer: '13% off',
    delivery: 'Free delivery within Kiambu County.',
    description:
      'Australian Napier cuttings for establishing productive fodder plots for dairy cows, beef animals, sheep, and goats.',
    specs: [
      { label: 'Pack', value: '50 cuttings' },
      { label: 'Spacing', value: '60-90 cm rows' },
      { label: 'Use', value: 'High-yield fodder' },
    ],
  },
  {
    name: 'Managu Seeds',
    slug: 'managu-seeds',
    gallery: ['managu-seeds', 'managu-seeds-2', 'managu-seeds-3'],
    fallback: '/slide_2.webp',
    imageSources: [seedlingTrayImage, '/slide_2.webp'],
    gallerySources: [[seedlingTrayImage], ['/african-nightshade.webp'], [tomatoSeedlingImage]],
    category: 'Indigenous Seeds',
    price: 'KSh 180 / packet',
    delivery: 'Free delivery within Kiambu County.',
    description:
      'African nightshade seeds for farmers and home growers bringing indigenous vegetables back into everyday meals.',
    specs: [
      { label: 'Pack', value: '10g packet' },
      { label: 'Germination', value: '7-14 days' },
      { label: 'Use', value: 'Traditional greens' },
    ],
  },
  {
    name: 'Terere Seeds',
    slug: 'terere-seeds',
    gallery: ['terere-seeds', 'terere-seeds-2', 'terere-seeds-3'],
    fallback: '/slide_2.webp',
    imageSources: [seedlingTrayImage, '/slide_2.webp'],
    gallerySources: [[seedlingTrayImage], [tomatoSeedlingImage], [seedlingTrayImage]],
    category: 'Indigenous Seeds',
    price: 'KSh 160 / packet',
    offer: '13% off',
    delivery: 'Free delivery within Kiambu County.',
    description:
      'Amaranth seeds for fast-growing traditional greens with strong market demand and good kitchen value.',
    specs: [
      { label: 'Pack', value: '10g packet' },
      { label: 'Harvest', value: '4-6 weeks' },
      { label: 'Use', value: 'Leaf vegetable' },
    ],
  },
  {
    name: 'Hybrid Sweet Corn Seeds',
    slug: 'sweet-corn-seeds',
    gallery: ['sweet-corn-seeds', 'sweet-corn-seeds-2', 'sweet-corn-seeds-3'],
    fallback: '/slide_2.webp',
    imageSources: [seedlingTrayImage, '/green-maize.jpg'],
    gallerySources: [[seedlingTrayImage], ['/green-maize.jpg'], [tomatoSeedlingImage]],
    category: 'Foreign Breed Seeds',
    price: 'KSh 520 / packet',
    delivery: 'Free delivery within Kiambu County.',
    description:
      'Foreign-bred sweet corn seeds for growers targeting tender cobs, direct sales, and home kitchen gardens.',
    specs: [
      { label: 'Pack', value: '100 seeds' },
      { label: 'Maturity', value: '75-90 days' },
      { label: 'Type', value: 'Hybrid sweet corn' },
    ],
  },
  {
    name: 'Broccoli Seedlings',
    slug: 'broccoli-seedlings',
    gallery: ['broccoli-seedlings', 'broccoli-seedlings-2', 'broccoli-seedlings-3'],
    fallback: '/slide_3.webp',
    imageSources: [seedlingTrayImage, '/slide_3.webp'],
    gallerySources: [[seedlingTrayImage], [tomatoSeedlingImage], [seedlingTrayImage]],
    category: 'Foreign Vegetable Seedlings',
    price: 'KSh 22 / seedling',
    delivery: 'Free delivery within Kiambu County.',
    description:
      'Broccoli seedlings for cool-season production and kitchen gardens looking for foreign vegetable varieties.',
    specs: [
      { label: 'Age', value: '4-6 weeks' },
      { label: 'Pack', value: '25 minimum' },
      { label: 'Type', value: 'Green sprouting broccoli' },
    ],
  },
  {
    name: 'Strawberry Seedlings',
    slug: 'strawberry-runners',
    gallery: ['strawberry-runners', 'strawberry-runners-2', 'strawberry-runners-3'],
    fallback: '/slide_5.webp',
    imageSources: [strawberrySeedlingImage, '/slide_5.webp'],
    gallerySources: [
      [strawberrySeedlingImage],
      [strawberryPlantImage],
      [strawberryGardenImage],
    ],
    category: 'Fruit Starters',
    price: 'KSh 45 / runner',
    offer: '13% off',
    delivery: 'Free delivery within Kiambu County.',
    description:
      'Strawberry seedlings for raised beds, containers, and small fruit projects, supplied with starter spacing guidance.',
    specs: [
      { label: 'Pack', value: '20 seedlings minimum' },
      { label: 'Planting', value: 'Beds or containers' },
      { label: 'Use', value: 'Fruit production' },
    ],
  },
  {
    name: 'Flower Seedling Mix',
    slug: 'flower-seedlings',
    gallery: ['flower-seedlings', 'flower-seedlings-2', 'flower-seedlings-3'],
    fallback: '/slide_3.webp',
    imageSources: [seedlingTrayImage, '/cut-flowers-mix.webp'],
    gallerySources: [[seedlingTrayImage], ['/cut-flowers-mix.webp'], [seedlingTrayImage]],
    category: 'Flower Seedlings',
    price: 'KSh 35 / seedling',
    delivery: 'Free delivery within Kiambu County.',
    description:
      'Mixed flower seedlings including marigold, carnation, petunia, and seasonal varieties for homes, events, and small gardens.',
    specs: [
      { label: 'Pack', value: '20 minimum' },
      { label: 'Variety', value: 'Seasonal mix' },
      { label: 'Use', value: 'Garden and decor' },
    ],
  },
];

function SeedsSeedlings({ onAddToCart }) {
  return (
    <ProductCatalog
      id="seeds-seedlings"
      eyebrow="Seeds And Seedlings"
      title="Strong starts for kitchen gardens, orchards, fodder plots, and farm projects."
      intro="Our seeds and seedlings are raised or selected for practical growing: indigenous vegetables, fruit trees, fodder starters, poultry starters, and a few foreign varieties for farmers who want to try something new."
      featuredSlug="strawberry-runners"
      products={products}
      onAddToCart={onAddToCart}
    />
  );
}

export default SeedsSeedlings;
