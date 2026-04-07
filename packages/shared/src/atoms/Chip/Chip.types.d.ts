import React from 'react';
export type ChipColor = 'default' | 'primary' | 'success' | 'warning' | 'error';
export type ChipVariant = 'filled' | 'outlined';
export type NativeDivProps = Omit<React.HTMLAttributes<HTMLDivElement>, 'className' | 'style'>;
export interface ChipProps extends NativeDivProps {
    /**
     * Label content of the chip
     */
    label: React.ReactNode;
    /**
     * Color variant of the chip
     */
    color?: ChipColor;
    /**
     * Visual style variant
     */
    variant?: ChipVariant;
    /**
     * Optional delete handler to show a delete icon
     */
    onDelete?: (e: React.MouseEvent<HTMLSpanElement, MouseEvent>) => void;
    /**
     * Optional icon to display before the label
     */
    icon?: React.ReactNode;
}
