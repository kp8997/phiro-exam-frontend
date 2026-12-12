import { Route, createRoutesFromElements } from 'react-router';

import Layout from '../shared/components/Layout';
import NotFound from '../shared/components/NotFound';
import PageError from '../shared/components/PageError';
import { ROUTES } from './constants';

const appRoutes = createRoutesFromElements(
  <Route element={<Layout />}>
    <Route errorElement={<PageError />} hydrateFallbackElement={<></>}>
      <Route path={ROUTES.CATALOG} lazy={() => import('../modules/catalog')} />
      <Route
        path={ROUTES.PRODUCT_DETAIL}
        lazy={() => import('../modules/productDetail')}
      />
      <Route path={ROUTES.JOBS} lazy={() => import('../modules/jobs')} />
      <Route path="*" element={<NotFound />} />
    </Route>
  </Route>
);

export default appRoutes;
