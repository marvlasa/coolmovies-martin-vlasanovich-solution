import React, { useEffect } from 'react';
import {
  Container,
  Grid,
  Box,
  CircularProgress,
  Alert,
  Paper,
  Fab,
} from '@mui/material';
import { Refresh } from '@mui/icons-material';
import { Typography } from '../../atoms';
import { MovieCard } from '../../organisms';
import { useAppDispatch, useAppSelector } from '../../../state';
import { reviewsActions } from '../../../features/reviews/state';
import { environment } from '../../../config/environment';

export interface ReviewsPageProps {
  /** Custom page title */
  title?: string;
  /** Custom subtitle */
  subtitle?: string;
}

/**
 * Reviews page template with full accessibility support
 * Follows WCAG 2.1 AA guidelines
 */
export const ReviewsPage: React.FC<ReviewsPageProps> = ({
  title = 'Movie Reviews',
  subtitle = 'Discover and review your favorite movies',
}) => {
  const dispatch = useAppDispatch();
  const { 
    movies, 
    loading, 
    error, 
    submittingReview, 
    reviewSubmissionError 
  } = useAppSelector((state) => state.reviews);

  useEffect(() => {
    dispatch(reviewsActions.fetchMovies());
  }, [dispatch]);

  const handleAddReview = (reviewData: { 
    movieId: string; 
    title: string; 
    body: string; 
    rating: number; 
    userId: string; 
  }) => {
    dispatch(reviewsActions.submitReview(reviewData));
  };

  const handleRefresh = () => {
    dispatch(reviewsActions.clearErrors());
    dispatch(reviewsActions.fetchMovies());
  };

  const handleClearError = () => {
    dispatch(reviewsActions.clearErrors());
  };

  // Loading state
  if (loading && movies.length === 0) {
    return (
      <Container 
        maxWidth="lg" 
        sx={{ 
          py: 4, 
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Box 
          sx={{ 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center',
            gap: 2,
          }}
          role="status"
          aria-live="polite"
        >
          <CircularProgress size={60} aria-label="Loading movies" />
          <Typography 
            variant="h6" 
            color="text.secondary"
            id="loading-text"
          >
            Loading movies...
          </Typography>
        </Box>
      </Container>
    );
  }

  return (
    <Container 
      maxWidth="lg" 
      sx={{ py: 4, minHeight: '100vh', position: 'relative' }}
    >
      {/* Skip link for accessibility */}
      <Box
        component="a"
        href="#main-content"
        sx={{
          position: 'absolute',
          left: '-9999px',
          top: '8px',
          zIndex: 9999,
          padding: '8px 12px',
          backgroundColor: 'primary.main',
          color: 'primary.contrastText',
          textDecoration: 'none',
          borderRadius: 1,
          '&:focus': {
            left: '8px',
          },
        }}
      >
        Skip to main content
      </Box>

      {/* Header */}
      <Paper 
        elevation={2} 
        sx={{
          p: 4,
          mb: 4,
          textAlign: 'center',
          background: 'linear-gradient(135deg, #6B46C1 0%, #8B5CF6 100%)',
          color: 'white',
        }}
        component="header"
        role="banner"
      >
        <Typography 
          variant="h3" 
          level="h1"
          gutterBottom
          sx={{ fontWeight: 700 }}
        >
          {title}
        </Typography>
        <Typography 
          variant="subtitle1" 
          sx={{ opacity: 0.9, fontWeight: 300, mb: 2 }}
        >
          {subtitle}
        </Typography>
        {environment.isDevelopment && (
          <Box 
            sx={{ 
              display: 'inline-flex',
              alignItems: 'center',
              backgroundColor: 'rgba(255, 255, 255, 0.2)',
              px: 2,
              py: 0.5,
              borderRadius: 1,
              fontSize: '0.875rem',
            }}
            role="status"
          >
            🚧 Development Mode
          </Box>
        )}
      </Paper>

      {/* Error Messages */}
      {error && (
        <Alert 
          severity="error" 
          onClose={handleClearError}
          sx={{ mb: 3 }}
          role="alert"
          aria-live="assertive"
        >
          <Typography level="h2" srOnly>
            Error
          </Typography>
          {error}
        </Alert>
      )}

      {reviewSubmissionError && (
        <Alert 
          severity="error" 
          onClose={handleClearError}
          sx={{ mb: 3 }}
          role="alert"
          aria-live="assertive"
        >
          <Typography level="h2" srOnly>
            Review Submission Error
          </Typography>
          Failed to submit review: {reviewSubmissionError}
        </Alert>
      )}

      {/* Main Content */}
      <Box
        component="main"
        id="main-content"
        role="main"
        aria-label="Movie reviews list"
      >
        {movies.length > 0 ? (
          <>
            <Typography level="h2" srOnly>
              Available Movies ({movies.length})
            </Typography>
            <Grid container spacing={3}>
              {movies.map((movie, index) => (
                <Grid item xs={12} sm={6} lg={4} key={movie.id}>
                  <MovieCard
                    movie={movie}
                    onAddReview={handleAddReview}
                    isSubmittingReview={submittingReview}
                  />
                </Grid>
              ))}
            </Grid>
          </>
        ) : !loading && (
          <Box 
            sx={{ 
              display: 'flex', 
              flexDirection: 'column', 
              alignItems: 'center',
              justifyContent: 'center',
              minHeight: '40vh',
              textAlign: 'center',
            }}
            role="status"
            aria-live="polite"
          >
            <Typography 
              variant="h5" 
              level="h2"
              color="text.secondary" 
              gutterBottom
            >
              No movies found
            </Typography>
            <Typography 
              variant="body1" 
              color="text.secondary"
              sx={{ maxWidth: '400px' }}
            >
              It looks like there are no movies available right now. 
              Try refreshing the page or check back later.
            </Typography>
          </Box>
        )}
      </Box>

      {/* Refresh Button */}
      <Fab
        color="primary"
        aria-label="Refresh movie list"
        sx={{
          position: 'fixed',
          bottom: 24,
          right: 24,
          zIndex: 1000,
        }}
        onClick={handleRefresh}
        disabled={loading}
      >
        <Refresh />
      </Fab>

      {/* Loading Overlay for Additional Actions */}
      {loading && movies.length > 0 && (
        <Box
          sx={{
            position: 'fixed',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            zIndex: 2000,
            backgroundColor: 'rgba(255, 255, 255, 0.9)',
            borderRadius: '50%',
            p: 2,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: 2,
          }}
          role="status"
          aria-live="polite"
          aria-label="Updating movies"
        >
          <CircularProgress />
        </Box>
      )}
    </Container>
  );
};
