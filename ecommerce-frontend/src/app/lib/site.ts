export const SIZES = ['S', 'M', 'L', 'XL', 'XXL'] as const;
export type Size = (typeof SIZES)[number];

export const LOW_STOCK_THRESHOLD = 5;

export const TICKER_MESSAGES = [
  'New season kits have landed',
  'Secure checkout powered by Stripe',
  'Every shirt quality-checked before dispatch',
  'Save favourites to your wishlist',
  'Home · Away · Third · Retro',
];

export const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'name', label: 'Name A–Z' },
] as const;
export type SortValue = (typeof SORT_OPTIONS)[number]['value'];
