import { QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter } from 'react-router';

import AppRoutes from '../routes';
import queryClient from '../shared/api/queryClient';

const App = () => (
  <QueryClientProvider client={queryClient}>
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  </QueryClientProvider>
);

export default App;
