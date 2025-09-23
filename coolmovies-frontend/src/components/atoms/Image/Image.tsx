import React from 'react';
import { Box } from '@mui/material';

export interface ImageProps {
  /** Image source URL */
  src: string;
  /** Alternative text for accessibility */
  alt: string;
  /** Image width */
  width?: string | number;
  /** Image height */
  height?: string | number;
  /** Loading state */
  loading?: 'lazy' | 'eager';
  /** Border radius */
  borderRadius?: string | number;
  /** Object fit property */
  objectFit?: 'cover' | 'contain' | 'fill' | 'none' | 'scale-down';
}

/**
 * Atomic Image component with accessibility and performance features
 * Includes proper alt text handling and loading optimization
 */
export const Image: React.FC<ImageProps> = ({
  src,
  alt,
  width = '100%',
  height = 'auto',
  loading = 'lazy',
  borderRadius = 0,
  objectFit = 'cover',
}) => {
  return (
    <Box
      component="img"
      src={src}
      alt={alt}
      loading={loading}
      sx={{
        width,
        height,
        borderRadius,
        objectFit,
        display: 'block',
      }}
      // Accessibility: Ensure decorative images have empty alt
      role={alt ? undefined : 'presentation'}
    />
  );
};
