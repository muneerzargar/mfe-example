import React from 'react';
import styles from './Chip.module.css';
import type { ChipProps } from './Chip.types';
import { getChipClasses } from './Chip.variants';

export const Chip = React.forwardRef<HTMLDivElement, ChipProps>(
  (
    {
      label,
      color = 'default',
      variant = 'filled',
      onDelete,
      icon,
      onClick,
      ...props
    },
    ref
  ) => {
    const isClickable = !!onClick;
    const classes = getChipClasses(styles, color, variant, isClickable);

    return (
      <div
        ref={ref}
        className={classes}
        onClick={onClick}
        {...props}
      >
        {icon && <span className={styles.icon}>{icon}</span>}
        <span className={styles.label}>{label}</span>
        {onDelete && (
          <span
            className={styles.deleteIcon}
            onClick={(e) => {
              e.stopPropagation();
              onDelete(e);
            }}
            role="button"
            tabIndex={0}
            aria-label="Delete"
          >
            &times;
          </span>
        )}
      </div>
    );
  }
);

Chip.displayName = 'Chip';
