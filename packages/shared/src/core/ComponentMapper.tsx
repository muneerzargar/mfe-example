import React, { Suspense } from 'react';
import { LayoutBlock } from './LayoutBlock';
import type { SDUIConfig } from './types';

// Import atomic and molecule components (Static)
import { Button, Chip } from '../atoms';
import { Breadcrumbs, ProductImageHero, ProductImageThumbnails, ProductTitle, MobileDrawer } from '../molecules';
import { Outlet as RouterOutlet } from 'react-router-dom';

// Dynamic imports for organisms
const Header = React.lazy(() => import('../organisms/Header/Header').then(m => ({ default: m.Header })));
const Footer = React.lazy(() => import('../organisms/Footer/Footer').then(m => ({ default: m.Footer })));

const Registry: Record<string, React.ComponentType<any>> = {
  layout: LayoutBlock,
  Button: Button,
  Chip: Chip,
  RouterOutlet: RouterOutlet,
  Header: Header,
  Footer: Footer,
  Breadcrumbs: Breadcrumbs,
  ProductImageHero: ProductImageHero,
  ProductImageThumbnails: ProductImageThumbnails,
  ProductTitle: ProductTitle,
  MobileDrawer: MobileDrawer,
};

export const ComponentMapper: React.FC<{ config: SDUIConfig }> = ({ config }) => {
  const Component = config.type ? Registry[config.type] : undefined;

  if (!Component) {
    console.warn(`[SDUI] Component of type "${config.type}" not found in Registry.`);
    return null;
  }

  return (
    <Suspense fallback={null}>
      <Component {...config.props} placement={config.placement}>
        {config.children}
      </Component>
    </Suspense>
  );
};
