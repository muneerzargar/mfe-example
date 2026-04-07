import React from 'react';
import { ComponentMapper } from './ComponentMapper';
import type { SDUIConfig } from './types';

import styles from './LayoutBlock.module.css';

interface LayoutBlockProps {
  placement?: string;
  children?: SDUIConfig[];
  [key: string]: any;
}

export const LayoutBlock: React.FC<LayoutBlockProps> = ({ placement = 'default', children, ...props }) => {
  const dynamicClassName = styles[`layout-placement-${placement}`] || styles['layout-placement-default'];

  return (
    <div className={dynamicClassName} {...props}>
      {children?.map((child, index) => (
        <ComponentMapper key={index} config={child} />
      ))}
    </div>
  );
};
