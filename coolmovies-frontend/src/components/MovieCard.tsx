import { Box, Button, Card, CardContent, CardMedia, Rating, Typography } from '@mui/material';
import type { Movie } from '../store/slices/moviesSlice';
import ReviewCard from './ReviewCard';

interface MovieCardProps {
  movie: Movie;
  onAddReview: (movie: Movie) => void;
}

export default function MovieCard({ movie, onAddReview }: MovieCardProps) {
  const reviews = movie.movieReviewsByMovieId?.nodes ?? [];
  const avgRating = reviews.length
    ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
    : 0;
  const director = movie.movieDirectorByMovieDirectorId;

  return (
    <Card>
      <CardMedia
        component="img"
        height="260"
        image={movie.imgUrl || '/placeholder.jpg'}
        alt={`Movie poster for ${movie.title}`}
        sx={{ objectFit: 'cover' }}
      />
      <CardContent>
        {movie.releaseDate && (
          <Typography variant="overline" component="p" sx={{ mb: 0.5, display: 'block' }}>
            {new Date(movie.releaseDate).getFullYear()}
          </Typography>
        )}

        <Typography variant="h5" gutterBottom sx={{ lineHeight: 1.25 }}>
          {movie.title}
        </Typography>

        {director && (
          <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1.5 }}>
            Director: {director.name}
          </Typography>
        )}

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
          <Rating value={avgRating} readOnly precision={0.1} size="small" />
          <Typography variant="body2" sx={{ color: 'neutral.400' }}>
            {reviews.length} review{reviews.length !== 1 ? 's' : ''}
          </Typography>
        </Box>

        <Button
          variant="contained"
          size="small"
          onClick={() => onAddReview(movie)}
          aria-label={`Add review for ${movie.title}`}
          sx={{ mb: 2 }}
        >
          Add Review
        </Button>

        {reviews.map((review) => (
          <ReviewCard key={review.id} review={review} />
        ))}
      </CardContent>
    </Card>
  );
}
