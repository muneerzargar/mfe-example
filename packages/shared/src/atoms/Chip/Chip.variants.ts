import type { ChipColor, ChipVariant } from './Chip.types';

export const getChipClasses = (
  styles: Record<string, string>,
  color: ChipColor = 'default',
  variant: ChipVariant = 'filled',
  isClickable: boolean = false
): string => {
  return [
    styles.chip,
    styles[`color-${color}`],
    styles[`variant-${variant}`],
    isClickable ? styles.clickable : '',
  ]
    .filter(Boolean)
    .join(' ');
};
