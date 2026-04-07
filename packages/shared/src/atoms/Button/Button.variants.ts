import type { ButtonVariant, ButtonSize } from './Button.types';

export const getButtonClasses = (
  styles: Record<string, string>,
  variant: ButtonVariant = 'primary',
  size: ButtonSize = 'medium',
  fullWidth: boolean = false
): string => {
  return [
    styles.button,
    styles[`variant-${variant}`],
    styles[`size-${size}`],
    fullWidth ? styles.fullWidth : '',
  ]
    .filter(Boolean)
    .join(' ');
};
