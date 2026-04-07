import type { Preview } from '@storybook/react'
import '../src/index.css'
import { useEffect } from 'react'

const BRAND_CSS_ID = 'brand-theme-css';

const preview: Preview = {
  globalTypes: {
    brand: {
      description: 'Active Brand Theme',
      defaultValue: 'brand-a',
      toolbar: {
        title: 'Brand',
        icon: 'paintbrush',
        items: ['brand-a', 'brand-b'],
        dynamicTitle: true,
      },
    },
  },
  decorators: [
    (Story, context) => {
      const activeBrand = context.globals.brand;

      useEffect(() => {
        // Find existing style/link tags and remove them if they exist
        const existingLink = document.getElementById(BRAND_CSS_ID);
        if (existingLink) {
          existingLink.remove();
        }

        // Dynamically recreate a link element that points to the Vite-served CSS file
        const link = document.createElement('link');
        link.id = BRAND_CSS_ID;
        link.rel = 'stylesheet';
        // Note: Vite dev server parses and serves /src/... routes directly
        link.href = `/src/styles/brands/${activeBrand}.css`;
        document.head.appendChild(link);
      }, [activeBrand]);

      return <Story />;
    },
  ],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
};

export default preview;