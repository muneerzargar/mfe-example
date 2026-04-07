import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@shared/styles/theme-core.css';
import { DynamicCheckout } from './pages/DynamicCheckout/DynamicCheckout';

import { Header, Footer } from '@shared/organisms';

/**
 * Checkout MFE bootstrap.
 * When loaded standalone (dev mode), renders DynamicCheckout as a preview.
 * In production, this module is consumed by the Shell as a remote.
 */
import { BrowserRouter } from 'react-router-dom';

const startApp = async () => {
  const brand = new URLSearchParams(window.location.search).get('brand') || (import.meta as any).env?.VITE_BRAND || 'brand-a';
  
  const loadTheme = async (b: string) => {
    try {
      await import(`../../packages/shared/src/styles/brands/${b}.css` /* default vite virtual resolve */);
    } catch (err) {
      try { await import(`@shared/styles/brands/${b}.css`); } catch(e) {}
    }
  };

  await loadTheme(brand);
  document.documentElement.setAttribute('data-brand', brand);

  if (typeof window !== 'undefined') {
    window.addEventListener('brand-change', async (e: any) => {
      const b = e.detail;
      document.documentElement.setAttribute('data-brand', b);
      await loadTheme(b);
    });
  }

  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <BrowserRouter>
        <Header />
        <DynamicCheckout />
        <Footer />
      </BrowserRouter>
    </StrictMode>,
  );
}

startApp();
