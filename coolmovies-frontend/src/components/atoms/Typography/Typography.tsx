import React, { memo, useMemo } from 'react';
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
 * Optimized with React.memo and useMemo for performance
 */
const TypographyComponent: React.FC<TypographyProps> = ({
  level,
  srOnly = false,
  children,
  sx,
  ...props
}) => {
  // Memoize expensive style calculations
  const srOnlyStyles = useMemo(() => srOnly ? {
    position: 'absolute' as const,
    width: '1px',
    height: '1px',
    padding: 0,
    margin: '-1px',
    overflow: 'hidden' as const,
    clip: 'rect(0, 0, 0, 0)',
    whiteSpace: 'nowrap' as const,
    border: 0,
  } : {}, [srOnly]);

  const componentProps = useMemo(() => level ? { component: level } : {}, [level]);
  
  const mergedSx = useMemo(() => ({ ...srOnlyStyles, ...sx }), [srOnlyStyles, sx]);

  return (
    <MuiTypography
      {...props}
      {...componentProps}
      sx={mergedSx}
    >
      {children}
    </MuiTypography>
  );
};

// Memoize the component to prevent unnecessary re-renders
export const Typography = memo(TypographyComponent);
