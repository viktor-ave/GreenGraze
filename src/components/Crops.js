import ProductCatalog from './ProductCatalog';

const products = [
  {
    name: 'Sukuma Wiki Kales',
    slug: 'sukuma-wiki-kales',
    gallery: ['sukuma-wiki-kales', 'sukuma-wiki-kales-2', 'sukuma-wiki-kales-3'],
    fallback: '/sukuma-wiki-kales.jpg',
    category: 'Leafy Greens',
    price: 'KSh 45 / bunch',
    delivery: 'Free delivery within Kiambu County.',
    description:
      'Fresh sukuma wiki harvested young for home kitchens, cafes, and small grocery sellers. Packed in clean bunches with strong color and good shelf life.',
    specs: [
      { label: 'Pack', value: '1 bunch' },
      { label: 'Harvest', value: 'Same-day cut' },
      { label: 'Use', value: 'Home and retail' },
    ],
  },
  {
    name: 'Hass Avocado',
    slug: 'hass-avocado',
    gallery: ['hass-avocado', 'hass-avocado-2', 'hass-avocado-3'],
    fallback: '/hass-avocado.webp',
    category: 'Fruit',
    price: 'KSh 35 / piece',
    delivery: 'Free delivery within Kiambu County.',
    description:
      'Creamy Hass avocados graded for size and ripeness, ideal for homes, hotels, and market stalls needing consistent quality.',
    specs: [
      { label: 'Grade', value: 'Medium-large' },
      { label: 'Pack', value: 'Dozen or crate' },
      { label: 'Ripeness', value: 'Mixed stage' },
    ],
  },
  {
    name: 'Apple Mangoes',
    slug: 'apple-mangoes-1',
    gallery: ['apple-mangoes-1', 'apple-mangoes-2', 'apple-mangoes-3'],
    fallback: '/apple-mangoes-1.jpg',
    category: 'Fruit',
    price: 'KSh 120 / kg',
    offer: '13% off',
    delivery: 'Free delivery within Kiambu County.',
    description:
      'Sweet mangoes selected for juicing, fresh eating, and fruit displays. Sold by weight for both household and small business orders.',
    specs: [
      { label: 'Pack', value: '1 kg minimum' },
      { label: 'Grade', value: 'Table quality' },
      { label: 'Season', value: 'Peak harvest' },
    ],
  },
  {
    name: 'Green Maize',
    slug: 'green-maize',
    gallery: ['green-maize', 'green-maize-2', 'green-maize-3'],
    fallback: '/green-maize.jpg',
    category: 'Cereal',
    price: 'KSh 40 / cob',
    delivery: 'Free delivery within Kiambu County.',
    description:
      'Fresh green maize for boiling, roasting, and local food vendors, harvested at the right stage for sweetness and tenderness.',
    specs: [
      { label: 'Pack', value: '10 cobs minimum' },
      { label: 'Harvest', value: 'Fresh picked' },
      { label: 'Use', value: 'Boil or roast' },
    ],
  },
  {
    name: 'Sweet Bananas',
    slug: 'sweet-bananas',
    gallery: ['sweet-bananas', 'sweet-bananas-2', 'sweet-bananas-3'],
    fallback: '/sweet-bananas.jpg',
    category: 'Fruit',
    price: 'KSh 180 / hand',
    delivery: 'Free delivery within Kiambu County.',
    description:
      'Naturally ripened bananas supplied in hands or bunches for families, fruit vendors, and cafes.',
    specs: [
      { label: 'Pack', value: 'Hand or bunch' },
      { label: 'Stage', value: 'Green to ripe' },
      { label: 'Use', value: 'Fresh eating' },
    ],
  },
  {
    name: 'Fresh Tomatoes',
    slug: 'fresh-tomatoes',
    gallery: ['fresh-tomatoes', 'fresh-tomatoes-2', 'fresh-tomatoes-3'],
    fallback: '/fresh-tomatoes.webp',
    category: 'Vegetable',
    price: 'KSh 140 / kg',
    offer: '13% off',
    delivery: 'Free delivery within Kiambu County.',
    description:
      'Firm red tomatoes selected for cooking, salads, and resale, supplied in small packs or crates depending on order size.',
    specs: [
      { label: 'Pack', value: '1 kg or crate' },
      { label: 'Grade', value: 'Firm red' },
      { label: 'Use', value: 'Kitchen and market' },
    ],
  },
  {
    name: 'Strawberries',
    slug: 'strawberries',
    gallery: ['strawberries', 'strawberries-2', 'strawberries-3'],
    fallback: '/strawberries.webp',
    category: 'Berry',
    price: 'KSh 280 / punnet',
    delivery: 'Free delivery within Kiambu County.',
    description:
      'Bright strawberries packed gently for desserts, smoothies, and fresh fruit bowls. Best delivered quickly after harvest.',
    specs: [
      { label: 'Pack', value: '250g punnet' },
      { label: 'Handling', value: 'Delicate chilled pack' },
      { label: 'Use', value: 'Dessert and fresh eating' },
    ],
  },
  {
    name: 'Nduma Arrowroots',
    slug: 'nduma-arrowroots',
    gallery: ['nduma-arrowroots', 'nduma-arrowroots-2', 'nduma-arrowroots-3'],
    fallback: '/nduma-arrowroots.jpg',
    category: 'Root Crop',
    price: 'KSh 160 / kg',
    delivery: 'Free delivery within Kiambu County.',
    description:
      'Clean arrowroots for boiling, breakfast, and healthy meal prep, selected for firm texture and good size.',
    specs: [
      { label: 'Pack', value: '1 kg minimum' },
      { label: 'Grade', value: 'Firm roots' },
      { label: 'Use', value: 'Boiling and meal prep' },
    ],
  },
  {
    name: 'Cassava',
    slug: 'cassava',
    gallery: ['cassava', 'cassava-2', 'cassava-3'],
    fallback: '/cassava.webp',
    category: 'Root Crop',
    price: 'KSh 95 / kg',
    offer: '13% off',
    delivery: 'Free delivery within Kiambu County.',
    description:
      'Fresh cassava roots for boiling, frying, flour, and traditional dishes. Sold cleaned and sorted by size.',
    specs: [
      { label: 'Pack', value: '1 kg minimum' },
      { label: 'Grade', value: 'Clean roots' },
      { label: 'Use', value: 'Boil, fry, flour' },
    ],
  },
  {
    name: 'Sweet Potatoes',
    slug: 'sweet-potatoes',
    gallery: ['sweet-potatoes', 'sweet-potatoes-2', 'sweet-potatoes-3'],
    fallback: '/sweet-potatoes.jpg',
    category: 'Root Crop',
    price: 'KSh 110 / kg',
    delivery: 'Free delivery within Kiambu County.',
    description:
      'Orange and white sweet potatoes selected for home cooking, school meals, and health-focused menus.',
    specs: [
      { label: 'Pack', value: '1 kg minimum' },
      { label: 'Type', value: 'Mixed varieties' },
      { label: 'Use', value: 'Boiling and roasting' },
    ],
  },
  {
    name: 'African Nightshade',
    slug: 'african-nightshade',
    gallery: ['african-nightshade', 'african-nightshade-2', 'african-nightshade-3'],
    fallback: '/african-nightshade.webp',
    category: 'Indigenous Vegetable',
    price: 'KSh 60 / bunch',
    delivery: 'Free delivery within Kiambu County.',
    description:
      'Managu harvested fresh for customers who love traditional vegetables with rich flavor and strong nutritional value.',
    specs: [
      { label: 'Pack', value: '1 bunch' },
      { label: 'Harvest', value: 'Fresh cut' },
      { label: 'Use', value: 'Traditional greens' },
    ],
  },
  {
    name: 'Cut Flowers Mix',
    slug: 'cut-flowers-mix',
    gallery: ['cut-flowers-mix', 'cut-flowers-mix-2', 'cut-flowers-mix-3'],
    fallback: '/cut-flowers-mix.webp',
    category: 'Flowers',
    price: 'KSh 650 / bouquet',
    offer: '13% off',
    delivery: 'Free delivery within Kiambu County.',
    description:
      'A rotating mix of roses, carnations, lilies, and alstroemeria for home decor, gifting, small events, and farm-to-vase displays.',
    specs: [
      { label: 'Pack', value: 'Mixed bouquet' },
      { label: 'Flowers', value: 'Seasonal varieties' },
      { label: 'Use', value: 'Home and events' },
    ],
  },
];

function Crops({ onAddToCart }) {
  return (
    <ProductCatalog
      id="crops"
      eyebrow="Fresh Crops"
      title="Daily harvests, staple foods, fruits, roots, and flowers."
      intro="GreenGraze crops are selected for freshness, useful pack sizes, and consistent supply for homes, kiosks, cafes, and local buyers who want clean produce with clear pricing."
      featuredSlug="apple-mangoes-1"
      products={products}
      onAddToCart={onAddToCart}
    />
  );
}

export default Crops;
