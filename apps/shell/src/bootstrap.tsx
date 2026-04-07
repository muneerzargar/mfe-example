import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@shared/styles/theme-core.css'
import './index.css'
import App from './App.tsx'

const startApp = async () => {
  // Read target brand from URL, fallback to environment variables, defaulting to 'brand-a'
  const brand = new URLSearchParams(window.location.search).get('brand') || import.meta.env.VITE_BRAND || 'brand-a';
  
  // Set initial brand attribute for CSS scoping
  document.documentElement.setAttribute('data-brand', brand);
  
  // Dynamically load the initial brand's CSS file
  try {
    await import(`./styles/brands/${brand}.css`);
    console.log(`Successfully loaded theme: ${brand}`);
  } catch (err) {
    console.error(`Failed to load CSS for brand: ${brand}.`, err);
  }

  // Listen for SPA brand theme switching
  if (typeof window !== 'undefined') {
    window.addEventListener('brand-change', async (e: any) => {
      const newBrand = e.detail;
      document.documentElement.setAttribute('data-brand', newBrand);
      try {
        console.log(`Successfully applying SPA theme update for: ${newBrand}`);
        await import(`./styles/brands/${newBrand}.css`);
      } catch (err) {
        console.error(`Failed to SPA load CSS for brand: ${newBrand}`, err);
      }
    });
  }

  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}

startApp()
