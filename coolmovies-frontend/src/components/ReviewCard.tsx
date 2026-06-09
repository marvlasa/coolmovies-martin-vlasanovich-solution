import { Box, Typography, Rating } from '@mui/material';
import type { Movie } from '../store/slices/moviesSlice';

export type Review = NonNullable<Movie['movieReviewsByMovieId']>['nodes'][number];

/** A single existing review, shown inside a MovieCard. */
export default function ReviewCard({ review }: { review: Review }) {
  return (
    <Box
      sx={{
        mt: 2,
        p: '16px 18px',
        bgcolor: 'neutral.700',
        borderRadius: '12px',
        border: '1px solid',
        borderColor: 'hairline.soft',
        transition: 'border-color 200ms ease',
        '&:hover': { borderColor: 'hairline.medium' },
      }}
    >
      <Typography variant="h6" sx={{ fontSize: '0.95rem', mb: 0.5 }}>
        {review.title}
      </Typography>
      <Rating value={review.rating} readOnly size="small" sx={{ mb: 1 }} />
      <Typography variant="body2" sx={{ color: 'neutral.200', lineHeight: 1.65, mb: 1.5 }}>
        {review.body}
      </Typography>
      {review.userByUserReviewerId && (
        <Typography variant="caption" sx={{ color: 'neutral.400' }}>
          - {review.userByUserReviewerId.name}
        </Typography>
      )}
    </Box>
  );
}
