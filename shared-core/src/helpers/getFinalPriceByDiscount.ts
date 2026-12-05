export const getFinalPriceByDiscount = (price: number, discount: number): number =>
  price * (1 - discount / 100);
