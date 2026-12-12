import { Route, createRoutesFromElements } from 'react-router';

import Layout from '../shared/components/Layout';
import NotFound from '../shared/components/NotFound';
import PageError from '../shared/components/PageError';
import { ROUTES } from './constants';
import { loadCatalog, loadJobs, loadProductDetail } from './pages';

const appRoutes = createRoutesFromElements(
  <Route element={<Layout />}>
    <Route errorElement={<PageError />} hydrateFallbackElement={<></>}>
      <Route path={ROUTES.CATALOG} lazy={loadCatalog} />
      <Route path={ROUTES.PRODUCT_DETAIL} lazy={loadProductDetail} />
      <Route path={ROUTES.JOBS} lazy={loadJobs} />
      <Route path="*" element={<NotFound />} />
    </Route>
  </Route>
);

export default appRoutes;
