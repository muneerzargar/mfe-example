import React from 'react';
import styles from './Button.module.css';
import type { ButtonProps } from './Button.types';
import { getButtonClasses } from './Button.variants';

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      variant = 'primary',
      size = 'medium',
      fullWidth = false,
      ...props
    },
    ref
  ) => {
    const classes = getButtonClasses(styles, variant, size, fullWidth);

    return (
      <button ref={ref} className={classes} {...props}>
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';