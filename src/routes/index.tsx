import { lazy } from 'react';
import { Route, Routes } from 'react-router';

import Layout from '../shared/components/Layout';
import NotFound from '../shared/components/NotFound';
import { ROUTES } from './constants';

const Catalog = lazy(() => import('../modules/catalog'));
const ProductDetail = lazy(() => import('../modules/productDetail'));
const Jobs = lazy(() => import('../modules/jobs'));

const AppRoutes = () => (
  <Routes>
    <Route element={<Layout />}>
      <Route path={ROUTES.CATALOG} element={<Catalog />} />
      <Route path={ROUTES.PRODUCT_DETAIL} element={<ProductDetail />} />
      <Route path={ROUTES.JOBS} element={<Jobs />} />
      <Route path="*" element={<NotFound />} />
    </Route>
  </Routes>
);

export default AppRoutes;
