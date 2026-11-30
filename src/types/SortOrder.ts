export const SortOrderType = {
  DEFAULT: 'default',
  NAME_ASC: 'name-asc',
  PRICE_ASC: 'price-asc',
  PRICE_DESC: 'price-desc',
} as const;

export type SortOrderType = typeof SortOrderType[keyof typeof SortOrderType];
