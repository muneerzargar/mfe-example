import type { Meta, StoryObj } from '@storybook/react';
import { Chip } from './Chip';

const meta = {
  title: 'Atoms/Chip',
  component: Chip,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    color: {
      control: 'select',
      options: ['default', 'primary', 'success', 'warning', 'error'],
    },
    variant: {
      control: 'radio',
      options: ['filled', 'outlined'],
    },
    label: {
      control: 'text',
    },
  },
} satisfies Meta<typeof Chip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: 'Default Chip',
    color: 'default',
  },
};

export const Primary: Story = {
  args: {
    label: 'Primary Chip',
    color: 'primary',
  },
};

export const Success: Story = {
  args: {
    label: 'Success Chip',
    color: 'success',
  },
};

export const Warning: Story = {
  args: {
    label: 'Warning Chip',
    color: 'warning',
  },
};

export const ErrorState: Story = {
  args: {
    label: 'Error Chip',
    color: 'error',
  },
};

export const Outlined: Story = {
  args: {
    label: 'Outlined Chip',
    variant: 'outlined',
    color: 'primary',
  },
};

export const Deletable: Story = {
  args: {
    label: 'Deletable Chip',
    onDelete: () => alert('Delete clicked!'),
  },
};

export const WithIcon: Story = {
  args: {
    label: 'Icon Chip',
    icon: '✨',
  },
};

export const Clickable: Story = {
  args: {
    label: 'Clickable Chip',
    onClick: () => alert('Chip clicked!'),
  },
};
