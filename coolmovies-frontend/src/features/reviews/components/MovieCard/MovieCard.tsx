import React, { FC, memo, useState } from 'react';
import { css } from '@emotion/react';
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Box,
  Chip,
  Rating,
  Collapse,
  IconButton,
  Button,
} from '@mui/material';
import { ExpandMore, ExpandLess, Add } from '@mui/icons-material';
import { Movie } from '../../state';
import { AddReviewDialog } from '../AddReviewDialog';

interface MovieCardProps {
  movie: Movie;
  onAddReview: (review: { movieId: string; title: string; body: string; rating: number; userId: string }) => void;
  isSubmittingReview: boolean;
}

const MovieCard: FC<MovieCardProps> = ({ movie, onAddReview, isSubmittingReview }) => {
  const [expanded, setExpanded] = useState(false);
  const [addReviewOpen, setAddReviewOpen] = useState(false);

  const reviews = movie.movieReviewsByMovieId?.nodes || [];
  const averageRating = reviews.length > 0 
    ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length 
    : 0;

  const handleAddReview = (reviewData: { title: string; body: string; rating: number }) => {
    onAddReview({
      ...reviewData,
      movieId: movie.id,
      userId: '1', // This would come from authentication in a real app
    });
    setAddReviewOpen(false);
  };

  return (
    <>
      <Card css={styles.card} role="article" aria-label={`Movie: ${movie.title}`}>
        <CardMedia
          component="img"
          height="300"
          image={movie.imgUrl || '/api/placeholder/300/400'}
          alt={`${movie.title} poster`}
          css={styles.media}
        />
        <CardContent css={styles.content}>
          <Typography variant="h5" component="h2" gutterBottom css={styles.title}>
            {movie.title}
          </Typography>
          
          {movie.movieDirectorByDirectorId && (
            <Typography variant="subtitle1" color="text.secondary" gutterBottom>
              Directed by {movie.movieDirectorByDirectorId.name}
            </Typography>
          )}
          
          {movie.releaseDate && (
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Released: {new Date(movie.releaseDate).getFullYear()}
            </Typography>
          )}

          <Box css={styles.ratingSection}>
            <Rating 
              value={averageRating} 
              readOnly 
              precision={0.1}
              aria-label={`Average rating: ${averageRating.toFixed(1)} out of 5 stars`}
            />
            <Typography variant="body2" color="text.secondary" component="span">
              ({averageRating.toFixed(1)}) • {reviews.length} review{reviews.length !== 1 ? 's' : ''}
            </Typography>
          </Box>

          <Box css={styles.actionSection}>
            <Button
              variant="contained"
              startIcon={<Add />}
              onClick={() => setAddReviewOpen(true)}
              disabled={isSubmittingReview}
              aria-label={`Add review for ${movie.title}`}
            >
              Add Review
            </Button>
            
            {reviews.length > 0 && (
              <IconButton
                onClick={() => setExpanded(!expanded)}
                aria-expanded={expanded}
                aria-label={expanded ? 'Hide reviews' : 'Show reviews'}
                css={styles.expandButton}
              >
                {expanded ? <ExpandLess /> : <ExpandMore />}
                <Typography variant="body2" css={styles.expandText}>
                  {expanded ? 'Hide' : 'Show'} Reviews
                </Typography>
              </IconButton>
            )}
          </Box>

          <Collapse in={expanded} timeout="auto" unmountOnExit>
            <Box css={styles.reviewsSection} role="region" aria-label="Movie reviews">
              {reviews.map((review) => (
                <Card key={review.id} css={styles.reviewCard} component="article">
                  <CardContent>
                    <Box css={styles.reviewHeader}>
                      <Typography variant="h6" component="h3">
                        {review.title}
                      </Typography>
                      <Rating value={review.rating} readOnly size="small" />
                    </Box>
                    
                    {review.userByUserReviewerId && (
                      <Typography variant="caption" color="text.secondary">
                        by {review.userByUserReviewerId.name}
                      </Typography>
                    )}
                    
                    <Typography variant="body2" css={styles.reviewBody}>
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
        onClose={() => setAddReviewOpen(false)}
        onSubmit={handleAddReview}
        movieTitle={movie.title}
        isSubmitting={isSubmittingReview}
      />
    </>
  );
};

const styles = {
  card: css({
    maxWidth: 400,
    margin: 'auto',
    transition: 'transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out',
    '&:hover': {
      transform: 'translateY(-4px)',
      boxShadow: '0 12px 20px -4px rgb(0 0 0 / 0.15)',
    },
  }),
  media: css({
    objectFit: 'cover',
  }),
  content: css({
    padding: '16px !important',
  }),
  title: css({
    fontWeight: 600,
    lineHeight: 1.3,
  }),
  ratingSection: css({
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginTop: '12px',
    marginBottom: '16px',
  }),
  actionSection: css({
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '16px',
  }),
  expandButton: css({
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    padding: '8px',
  }),
  expandText: css({
    fontSize: '0.875rem',
  }),
  reviewsSection: css({
    marginTop: '16px',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  }),
  reviewCard: css({
    backgroundColor: '#f8f9fa',
    borderLeft: '4px solid #6B46C1',
  }),
  reviewHeader: css({
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '8px',
  }),
  reviewBody: css({
    marginTop: '8px',
    lineHeight: 1.6,
  }),
};

export default memo(MovieCard);
