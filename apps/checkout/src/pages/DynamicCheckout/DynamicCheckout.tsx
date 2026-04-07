import React, { Suspense } from 'react';
import checkoutLayoutConfig from '../../config/checkoutLayout.json';
import { ComponentMapper, type SDUIConfig } from '@shared/core';

export const DynamicCheckout: React.FC = () => {
  return (
    <Suspense fallback={<div>Loading Page...</div>}>
      <main style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto', minHeight: '80vh' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap' }}>
          {checkoutLayoutConfig.layouts.map((layoutConfig: any, index: number) => (
            <ComponentMapper key={index} config={layoutConfig as SDUIConfig} />
          ))}
        </div>
      </main>
    </Suspense>
  );
};

export default DynamicCheckout;
