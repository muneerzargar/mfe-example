import React from 'react';
import styles from './Footer.module.css';

interface FooterProps {
  copyright?: string;
}

export const Footer: React.FC<FooterProps> = ({ copyright = '2026 MultiBrand' }) => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.links}>
          <ul>
            <li><a href="#">About Us</a></li>
            <li><a href="#">Careers</a></li>
          </ul>
          <ul>
            <li><a href="#">Help</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
        </div>
        <div className={styles.bottom}>
          <p>&copy; {copyright}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
