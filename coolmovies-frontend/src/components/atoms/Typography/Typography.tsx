import React from 'react';
import { Typography as MuiTypography, TypographyProps as MuiTypographyProps } from '@mui/material';

export interface TypographyProps extends Omit<MuiTypographyProps, 'component'> {
  /** Semantic heading level for accessibility */
  level?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  /** Screen reader only text */
  srOnly?: boolean;
}

/**
 * Atomic Typography component with accessibility features
 * Separates visual styling from semantic meaning
 */
export const Typography: React.FC<TypographyProps> = ({
  level,
  srOnly = false,
  children,
  sx,
  ...props
}) => {
  const srOnlyStyles = srOnly ? {
    position: 'absolute' as const,
    width: '1px',
    height: '1px',
    padding: 0,
    margin: '-1px',
    overflow: 'hidden' as const,
    clip: 'rect(0, 0, 0, 0)',
    whiteSpace: 'nowrap' as const,
    border: 0,
  } : {};

  const componentProps = level ? { component: level } : {};

  return (
    <MuiTypography
      {...props}
      {...componentProps}
      sx={{ ...srOnlyStyles, ...sx }}
    >
      {children}
    </MuiTypography>
  );
};
