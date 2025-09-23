import React, { useState, memo, useCallback, useMemo } from 'react';
import {
  Card,
  CardContent,
  Box,
  Collapse,
  IconButton,
} from '@mui/material';
import { ExpandMore, ExpandLess, Add } from '@mui/icons-material';
import { Typography, Button } from '../../atoms';
import { MoviePoster, Rating } from '../../molecules';
import { AddReviewDialog } from '../../../features/reviews/components/AddReviewDialog';

export interface Movie {
  id: string;
  title: string;
  imgUrl?: string;
  releaseDate?: string;
  movieDirectorByMovieDirectorId?: {
    id: string;
    name: string;
    age?: number;
  };
  movieReviewsByMovieId?: {
    nodes: Array<{
      id: string;
      title: string;
      body: string;
      rating: number;
      userByUserReviewerId?: {
        id: string;
        name: string;
      };
    }>;
  };
}

export interface MovieCardProps {
  /** Movie data */
  movie: Movie;
  /** Callback when review is added */
  onAddReview: (review: { 
    movieId: string; 
    title: string; 
    body: string; 
    rating: number; 
    userId: string;
  }) => void;
  /** Loading state for review submission */
  isSubmittingReview?: boolean;
}

/**
 * Movie card organism displaying movie information and reviews
 * Follows WCAG 2.1 accessibility guidelines
 * Optimized with React.memo and hooks for performance
 */
const MovieCardComponent: React.FC<MovieCardProps> = ({
  movie,
  onAddReview,
  isSubmittingReview = false,
}) => {
  const [expanded, setExpanded] = useState(false);
  const [addReviewOpen, setAddReviewOpen] = useState(false);

  // Memoize expensive calculations
  const reviews = useMemo(() => movie.movieReviewsByMovieId?.nodes || [], [movie.movieReviewsByMovieId?.nodes]);
  
  const averageRating = useMemo(() => 
    reviews.length > 0 
      ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length 
      : 0,
    [reviews]
  );

  const releaseYear = useMemo(() => 
    movie.releaseDate ? new Date(movie.releaseDate).getFullYear() : null,
    [movie.releaseDate]
  );

  // Memoize event handlers
  const handleAddReview = useCallback((reviewData: { title: string; body: string; rating: number }) => {
    onAddReview({
      ...reviewData,
      movieId: movie.id,
      userId: '1', // This would come from authentication
    });
    setAddReviewOpen(false);
  }, [onAddReview, movie.id]);

  const handleExpandToggle = useCallback(() => {
    setExpanded(prev => !prev);
  }, []);

  const handleAddReviewOpen = useCallback(() => {
    setAddReviewOpen(true);
  }, []);

  const handleAddReviewClose = useCallback(() => {
    setAddReviewOpen(false);
  }, []);

  return (
    <>
      <Card
        sx={{
          maxWidth: 400,
          margin: 'auto',
          transition: 'transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out',
          '&:hover': {
            transform: 'translateY(-4px)',
            boxShadow: '0 12px 20px -4px rgb(0 0 0 / 0.15)',
          },
        }}
        role="article"
        aria-labelledby={`movie-title-${movie.id}`}
      >
        <Box sx={{ position: 'relative' }}>
          <MoviePoster
            src={movie.imgUrl || '/api/placeholder/300/400'}
            title={movie.title}
            width="100%"
            height={300}
          />
        </Box>
        
        <CardContent sx={{ padding: 2 }}>
          <Typography 
            variant="h5" 
            level="h2"
            id={`movie-title-${movie.id}`}
            gutterBottom
            sx={{ fontWeight: 600, lineHeight: 1.3 }}
          >
            {movie.title}
          </Typography>
          
          {movie.movieDirectorByMovieDirectorId && (
            <Typography 
              variant="subtitle1" 
              color="text.secondary" 
              gutterBottom
            >
              Directed by {movie.movieDirectorByMovieDirectorId.name}
            </Typography>
          )}
          
          {releaseYear && (
            <Typography 
              variant="body2" 
              color="text.secondary" 
              gutterBottom
            >
              Released: {releaseYear}
            </Typography>
          )}

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, my: 2 }}>
            <Rating
              value={averageRating}
              readOnly
              showValue
              aria-label={`Average rating: ${averageRating.toFixed(1)} out of 5 stars`}
            />
            <Typography variant="body2" color="text.secondary">
              {reviews.length} review{reviews.length !== 1 ? 's' : ''}
            </Typography>
          </Box>

          <Box sx={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            mb: 2 
          }}>
            <Button
              variant="contained"
              startIcon={<Add />}
              onClick={handleAddReviewOpen}
              loading={isSubmittingReview}
              aria-label={`Add review for ${movie.title}`}
            >
              Add Review
            </Button>
            
            {reviews.length > 0 && (
              <IconButton
                onClick={handleExpandToggle}
                aria-expanded={expanded}
                aria-label={expanded ? 'Hide reviews' : 'Show reviews'}
                sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}
              >
                {expanded ? <ExpandLess /> : <ExpandMore />}
                <Typography variant="body2">
                  {expanded ? 'Hide' : 'Show'} Reviews
                </Typography>
              </IconButton>
            )}
          </Box>

          <Collapse in={expanded} timeout="auto" unmountOnExit>
            <Box 
              sx={{ mt: 2, display: 'flex', flexDirection: 'column', gap: 1.5 }}
              role="region" 
              aria-label="Movie reviews"
            >
              {reviews.map((review) => (
                <Card 
                  key={review.id}
                  sx={{
                    backgroundColor: 'grey.50',
                    borderLeft: '4px solid',
                    borderColor: 'primary.main',
                  }}
                  component="article"
                >
                  <CardContent>
                    <Box sx={{ 
                      display: 'flex', 
                      justifyContent: 'space-between', 
                      alignItems: 'flex-start',
                      mb: 1 
                    }}>
                      <Typography variant="h6" level="h3">
                        {review.title}
                      </Typography>
                      <Rating 
                        value={review.rating} 
                        readOnly 
                        size="small"
                        showValue={false}
                      />
                    </Box>
                    
                    {review.userByUserReviewerId && (
                      <Typography variant="caption" color="text.secondary">
                        by {review.userByUserReviewerId.name}
                      </Typography>
                    )}
                    
                    <Typography 
                      variant="body2" 
                      sx={{ mt: 1, lineHeight: 1.6 }}
                    >
                      {review.body}
                    </Typography>
                  </CardContent>
                </Card>
              ))}
            </Box>
          </Collapse>
        </CardContent>
      </Card>

      <AddReviewDialog
        open={addReviewOpen}
        onClose={handleAddReviewClose}
        onSubmit={handleAddReview}
        movieTitle={movie.title}
        isSubmitting={isSubmittingReview}
      />
    </>
  );
};

// Memoize the component to prevent unnecessary re-renders
export const MovieCard = memo(MovieCardComponent);
