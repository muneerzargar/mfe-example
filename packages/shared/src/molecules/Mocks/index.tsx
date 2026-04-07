import React from 'react';

export const Breadcrumbs: React.FC<{ paths?: string[] }> = ({ paths = [] }) => (
  <nav style={{ paddingBottom: '1rem', color: '#666' }}>
    {paths.join(' / ')}
  </nav>
);

export const ProductImageHero: React.FC = () => (
  <div style={{ width: '100%', height: '500px', backgroundColor: '#e5e7eb', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '8px' }}>
    Main View
  </div>
);

export const ProductImageThumbnails: React.FC = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
    <div style={{ width: '80px', height: '80px', backgroundColor: '#d1d5db', borderRadius: '4px' }}></div>
    <div style={{ width: '80px', height: '80px', backgroundColor: '#d1d5db', borderRadius: '4px' }}></div>
    <div style={{ width: '80px', height: '80px', backgroundColor: '#d1d5db', borderRadius: '4px' }}></div>
  </div>
);

export const ProductTitle: React.FC<{ title?: string }> = ({ title }) => (
  <h1 style={{ fontSize: '2rem', margin: '0' }}>{title}</h1>
);

export const MobileDrawer: React.FC<{ buttonLabel?: string }> = ({ buttonLabel }) => (
  <div style={{ padding: '1rem', border: '1px dashed #9ca3af', borderRadius: '8px', textAlign: 'center', backgroundColor: '#f9fafb', margin: '1rem 0' }}>
    <button style={{ padding: '0.75rem 1.5rem', fontSize: '1rem', cursor: 'pointer' }}>
      {buttonLabel || 'Open Drawer'}
    </button>
    <p style={{ fontSize: '0.875rem', color: '#6b7280', marginTop: '0.5rem' }}>[ Mobile Drawer Override Active ]</p>
  </div>
);
