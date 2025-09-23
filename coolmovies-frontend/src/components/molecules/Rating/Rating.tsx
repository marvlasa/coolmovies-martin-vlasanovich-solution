import React, { memo, useCallback } from 'react';
import { Box, Rating as MuiRating } from '@mui/material';
import { Typography } from '../../atoms';

export interface RatingProps {
  /** Rating value (0-5) */
  value: number;
  /** Maximum rating value */
  max?: number;
  /** Show numeric value */
  showValue?: boolean;
  /** Read-only mode */
  readOnly?: boolean;
  /** Size of the rating component */
  size?: 'small' | 'medium' | 'large';
  /** Callback when rating changes */
  onChange?: (value: number | null) => void;
  /** Accessible label */
  'aria-label'?: string;
}

/**
 * Rating component with accessibility features
 * Molecular component for displaying and editing ratings
 * Optimized with React.memo and useCallback
 */
const RatingComponent: React.FC<RatingProps> = ({
  value,
  max = 5,
  showValue = true,
  readOnly = true,
  size = 'medium',
  onChange,
  'aria-label': ariaLabel,
}) => {
  const handleChange = useCallback((_: React.SyntheticEvent, newValue: number | null) => {
    onChange?.(newValue);
  }, [onChange]);

  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 1,
      }}
    >
      <MuiRating
        value={value}
        max={max}
        size={size}
        readOnly={readOnly}
        onChange={handleChange}
        aria-label={ariaLabel || `Rating: ${value} out of ${max} stars`}
        precision={0.5}
      />
      {showValue && (
        <Typography
          variant="body2"
          color="text.secondary"
          aria-label={`${value} out of ${max} stars`}
        >
          ({value}/{max})
        </Typography>
      )}
    </Box>
  );
};

// Memoize the component to prevent unnecessary re-renders
export const Rating = memo(RatingComponent);
