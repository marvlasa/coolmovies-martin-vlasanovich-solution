import React from 'react';
import { Box } from '@mui/material';
import { Image } from '../../atoms';

export interface MoviePosterProps {
  /** Movie poster image URL */
  src: string;
  /** Movie title for alt text */
  title: string;
  /** Poster width */
  width?: string | number;
  /** Poster height */
  height?: string | number;
}

/**
 * Movie poster component with optimized loading and accessibility
 * Molecular component combining Image atom with movie-specific styling
 */
export const MoviePoster: React.FC<MoviePosterProps> = ({
  src,
  title,
  width = 200,
  height = 300,
}) => {
  return (
    <Box
      sx={{
        position: 'relative',
        overflow: 'hidden',
        borderRadius: 2,
        boxShadow: 2,
        transition: 'transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out',
        '&:hover': {
          transform: 'scale(1.02)',
          boxShadow: 4,
        },
      }}
    >
      <Image
        src={src}
        alt={`${title} movie poster`}
        width={width}
        height={height}
        borderRadius={2}
        loading="lazy"
      />
    </Box>
  );
};
