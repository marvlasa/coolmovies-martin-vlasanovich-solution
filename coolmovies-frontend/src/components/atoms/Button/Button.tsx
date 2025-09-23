import React, { memo } from 'react';
import { Button as MuiButton, ButtonProps as MuiButtonProps } from '@mui/material';

export interface ButtonProps extends Omit<MuiButtonProps, 'color'> {
  /** Button variant */
  variant?: 'contained' | 'outlined' | 'text';
  /** Button color theme */
  color?: 'primary' | 'secondary' | 'error' | 'warning' | 'info' | 'success';
  /** Button size */
  size?: 'small' | 'medium' | 'large';
  /** Loading state */
  loading?: boolean;
  /** Full width button */
  fullWidth?: boolean;
  /** Accessible label for screen readers */
  'aria-label'?: string;
}

/**
 * Atomic Button component with accessibility features
 * Follows WCAG 2.1 guidelines for button accessibility
 * Optimized with React.memo for performance
 */
const ButtonComponent: React.FC<ButtonProps> = ({
  children,
  variant = 'contained',
  color = 'primary',
  size = 'medium',
  loading = false,
  disabled,
  'aria-label': ariaLabel,
  ...props
}) => {
  return (
    <MuiButton
      variant={variant}
      color={color}
      size={size}
      disabled={disabled || loading}
      aria-label={ariaLabel || (typeof children === 'string' ? children : undefined)}
      {...props}
    >
      {loading ? 'Loading...' : children}
    </MuiButton>
  );
};

// Memoize the component to prevent unnecessary re-renders
export const Button = memo(ButtonComponent);
