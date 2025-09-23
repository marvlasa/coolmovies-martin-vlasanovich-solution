import React from 'react';
import { Box, CircularProgress, Skeleton } from '@mui/material';
import { Typography } from '../Typography';

export interface LoadingProps {
  /** Loading variant */
  variant?: 'spinner' | 'skeleton' | 'minimal';
  /** Loading message */
  message?: string;
  /** Size of the loading indicator */
  size?: 'small' | 'medium' | 'large';
  /** Full height loading */
  fullHeight?: boolean;
  /** Number of skeleton lines (for skeleton variant) */
  lines?: number;
  /** Custom aria-label */
  'aria-label'?: string;
}

/**
 * Loading component with multiple variants and accessibility features
 * Provides visual feedback during async operations
 */
export const Loading: React.FC<LoadingProps> = ({
  variant = 'spinner',
  message = 'Loading...',
  size = 'medium',
  fullHeight = false,
  lines = 3,
  'aria-label': ariaLabel,
}) => {
  const getSizeValue = () => {
    switch (size) {
      case 'small': return 24;
      case 'large': return 64;
      default: return 40;
    }
  };

  const containerSx = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
    p: 2,
    ...(fullHeight && { minHeight: '50vh' }),
  };

  if (variant === 'minimal') {
    return (
      <Box
        sx={containerSx}
        role="status"
        aria-label={ariaLabel || message}
      >
        <CircularProgress size={getSizeValue()} />
      </Box>
    );
  }

  if (variant === 'skeleton') {
    return (
      <Box
        sx={{ p: 2 }}
        role="status"
        aria-label={ariaLabel || 'Loading content'}
      >
        {Array.from({ length: lines }).map((_, index) => (
          <Skeleton
            key={index}
            variant="text"
            height={index === 0 ? 40 : 20}
            sx={{
              mb: 1,
              width: index === 0 ? '60%' : index === lines - 1 ? '40%' : '100%',
            }}
          />
        ))}
      </Box>
    );
  }

  return (
    <Box
      sx={containerSx}
      role="status"
      aria-live="polite"
      aria-label={ariaLabel || message}
    >
      <CircularProgress size={getSizeValue()} />
      <Typography
        variant="body2"
        color="text.secondary"
        sx={{ textAlign: 'center' }}
      >
        {message}
      </Typography>
    </Box>
  );
};