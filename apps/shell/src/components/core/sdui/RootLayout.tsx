import React from 'react';
import { ComponentMapper } from '@shared/core/ComponentMapper';
import type { SDUIConfig } from '@shared/core/types';
import appLayoutConfig from '../../../config/appLayout.json';

export const RootLayout: React.FC = () => {
  // In a real application, you would fetch this from a BFF endpoint.
  // For now, we mock the global shell structure.
  const layoutData = appLayoutConfig as SDUIConfig[];

  return (
    <div className="remote-shell-layout">
      {layoutData.map((item, index) => (
        <ComponentMapper key={index} config={item} />
      ))}
    </div>
  );
};
