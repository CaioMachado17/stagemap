import React from 'react';
import ReactDOM from 'react-dom/client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './index.css';

// A single QueryClient instance for the whole app. React Query uses this to
// cache server responses (e.g. property lists, furniture data) so we don't
// re-fetch data every time a component re-renders.
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000, // data is considered "fresh" for 30s before refetching
      retry: 1,
    },
  },
});

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    {/* BrowserRouter enables client-side routing (Dashboard, Properties, etc.) */}
    <BrowserRouter>
      {/* QueryClientProvider makes React Query available to every component */}
      <QueryClientProvider client={queryClient}>
        <App />
      </QueryClientProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
