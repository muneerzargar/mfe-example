import React from 'react';
export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
export type ButtonSize = 'small' | 'medium' | 'large';
export type NativeButtonProps = Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'style'>;
export interface ButtonProps extends NativeButtonProps {
    /**
     * Defines the visual style of the button
     */
    variant?: ButtonVariant;
    /**
     * How large should the button be?
     */
    size?: ButtonSize;
    /**
     * Full width button
     */
    fullWidth?: boolean;
}
