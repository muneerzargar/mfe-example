import React, { useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import styles from './Header.module.css';

interface NavItem {
  label: string;
  url?: string;
  children?: NavItem[];
}

interface HeaderProps {
  brandName?: string;
  navItems?: NavItem[];
}

const defaultNavItems: NavItem[] = [
  { label: 'Home', url: '/' }
];

export const Header: React.FC<HeaderProps> = ({ brandName = 'MultiBrand', navItems = defaultNavItems }) => {
  const [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
    const brand = searchParams.get('brand') || 'brand-a';
    document.documentElement.setAttribute('data-brand', brand);
    window.dispatchEvent(new CustomEvent('brand-change', { detail: brand }));
  }, [searchParams]);

  return (
    <header className={styles.header}>
      <div className={styles.logo}>{brandName}</div>
      <nav className={styles.navigation}>
        <ul className={styles.level1}>
          {navItems.map((lvl1, idx1) => (
            <li key={idx1} className={styles.navItem}>
              {lvl1.url ? <Link to={lvl1.url}>{lvl1.label}</Link> : <span>{lvl1.label}</span>}
              {lvl1.children && (
                <ul className={styles.level2}>
                  {lvl1.children.map((lvl2, idx2) => (
                    <li key={idx2} className={styles.navItem}>
                      {lvl2.url ? <Link to={lvl2.url}>{lvl2.label}</Link> : <span>{lvl2.label}</span>}
                      {lvl2.children && (
                        <ul className={styles.level3}>
                          {lvl2.children.map((lvl3, idx3) => (
                            <li key={idx3} className={styles.navItem}>
                              <Link to={lvl3.url || '#'}>{lvl3.label}</Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </nav>
      <div className={styles.actions}>
        <select 
          className={styles.brandDropdown}
          style={{ 
            padding: '0.4rem 1rem', 
            marginRight: '1rem', 
            borderRadius: '4px', 
            border: '2px solid var(--color-primary, #646cff)', 
            backgroundColor: 'var(--color-primary, #646cff)', 
            color: '#ffffff',
            fontWeight: '600',
            cursor: 'pointer'
          }}
          value={searchParams.get('brand') || 'brand-a'}
          onChange={(e) => {
            const newBrand = e.target.value;
            setSearchParams((prev) => {
              prev.set('brand', newBrand);
              return prev;
            });
            // Force immediate theme update event
            window.dispatchEvent(new CustomEvent('brand-change', { detail: newBrand }));
          }}
        >
          <option value="brand-a">Brand A</option>
          <option value="brand-b">Brand B</option>
        </select>
      </div>
    </header>
  );
};
