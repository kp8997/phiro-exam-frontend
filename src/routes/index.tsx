import { lazy } from 'react';
import { Route, createRoutesFromElements } from 'react-router';

import Layout from '../shared/components/Layout';
import NotFound from '../shared/components/NotFound';
import { ROUTES } from './constants';

const Catalog = lazy(() => import('../modules/catalog'));
const ProductDetail = lazy(() => import('../modules/productDetail'));
const Jobs = lazy(() => import('../modules/jobs'));

const appRoutes = createRoutesFromElements(
  <Route element={<Layout />}>
    <Route path={ROUTES.CATALOG} element={<Catalog />} />
    <Route path={ROUTES.PRODUCT_DETAIL} element={<ProductDetail />} />
    <Route path={ROUTES.JOBS} element={<Jobs />} />
    <Route path="*" element={<NotFound />} />
  </Route>
);

export default appRoutes;
