export const getProductCountText = (count: number) =>
  `${count.toLocaleString('en')} ${count === 1 ? 'product' : 'products'}`;
