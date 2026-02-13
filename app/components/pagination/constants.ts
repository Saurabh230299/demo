// app/pagination/constants.ts
export const ITEMS = Array.from(
  { length: 50 },
  (_, i) => `Item ${i + 1}`
);

export const ITEMS_PER_PAGE = 5;
