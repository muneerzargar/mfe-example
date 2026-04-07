import React, { Suspense } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { RootLayout } from './components/core/sdui/RootLayout';
import './App.css';

/**
 * Remote MFE Pages — loaded at runtime from their respective remote servers.
 * Each remote exposes its page component via Module Federation.
 * During development, fall back to local stubs if the remote is not running.
 */
const DynamicPDP = React.lazy(() => import('product/DynamicPDP').then(m => ({ default: m.DynamicPDP || (m.default as any)?.DynamicPDP || m.default })));
const DynamicPLP = React.lazy(() => import('product/DynamicPLP').then(m => ({ default: m.DynamicPLP || (m.default as any)?.DynamicPLP || m.default })));
const DynamicCheckout = React.lazy(() => import('checkout/DynamicCheckout').then(m => ({ default: m.DynamicCheckout || (m.default as any)?.DynamicCheckout || m.default })));

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <Suspense fallback={null}><DynamicPLP /></Suspense>,
      },
      {
        path: 'pdp/:id',
        element: <Suspense fallback={null}><DynamicPDP /></Suspense>,
      },
      {
        path: 'checkout',
        element: <Suspense fallback={null}><DynamicCheckout /></Suspense>,
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
