export const loadCatalog = () => import('../modules/catalog');
export const loadProductDetail = () => import('../modules/productDetail');
export const loadJobs = () => import('../modules/jobs');

export const preloadPages = () =>
  Promise.allSettled([loadCatalog(), loadProductDetail(), loadJobs()]);
