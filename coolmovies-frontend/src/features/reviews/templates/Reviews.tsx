import React, { FC, memo, useEffect } from 'react';
import { css } from '@emotion/react';
import {
  Container,
  Typography,
  Grid,
  Box,
  CircularProgress,
  Alert,
  Paper,
  Fab,
} from '@mui/material';
import { Refresh } from '@mui/icons-material';
import { useAppDispatch, useAppSelector } from '../../../state';
import { reviewsActions } from '../state';
import { MovieCard } from '../components/MovieCard';

const Reviews: FC = () => {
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

  if (loading && movies.length === 0) {
    return (
      <Container css={styles.container}>
        <Box css={styles.loadingContainer}>
          <CircularProgress size={60} />
          <Typography variant="h6" css={styles.loadingText}>
            Loading movies...
          </Typography>
        </Box>
      </Container>
    );
  }

  return (
    <Container css={styles.container}>
      {/* Header */}
      <Paper elevation={2} css={styles.header}>
        <Typography variant="h3" component="h1" css={styles.title}>
          Movie Reviews
        </Typography>
        <Typography variant="subtitle1" css={styles.subtitle}>
          Discover and review your favorite movies
        </Typography>
      </Paper>

      {/* Error Messages */}
      {error && (
        <Alert 
          severity="error" 
          onClose={handleClearError}
          css={styles.alert}
          role="alert"
        >
          {error}
        </Alert>
      )}

      {reviewSubmissionError && (
        <Alert 
          severity="error" 
          onClose={handleClearError}
          css={styles.alert}
          role="alert"
        >
          Failed to submit review: {reviewSubmissionError}
        </Alert>
      )}

      {/* Movies Grid */}
      {movies.length > 0 ? (
        <Grid container spacing={3} css={styles.moviesGrid}>
          {movies.map((movie) => (
            <Grid item xs={12} sm={6} md={4} key={movie.id}>
              <MovieCard
                movie={movie}
                onAddReview={handleAddReview}
                isSubmittingReview={submittingReview}
              />
            </Grid>
          ))}
        </Grid>
      ) : !loading && (
        <Box css={styles.emptyState}>
          <Typography variant="h5" color="text.secondary" gutterBottom>
            No movies found
          </Typography>
          <Typography variant="body1" color="text.secondary">
            It looks like there are no movies available right now.
          </Typography>
        </Box>
      )}

      {/* Refresh Button */}
      <Fab
        color="primary"
        aria-label="Refresh movies"
        css={styles.refreshButton}
        onClick={handleRefresh}
        disabled={loading}
      >
        <Refresh />
      </Fab>

      {/* Loading Overlay for Additional Actions */}
      {loading && movies.length > 0 && (
        <Box css={styles.loadingOverlay}>
          <CircularProgress />
        </Box>
      )}
    </Container>
  );
};

const styles = {
  container: css({
    paddingTop: '32px',
    paddingBottom: '32px',
    minHeight: '100vh',
    position: 'relative',
  }),
  header: css({
    padding: '32px',
    marginBottom: '32px',
    textAlign: 'center',
    background: 'linear-gradient(135deg, #6B46C1 0%, #8B5CF6 100%)',
    color: 'white',
  }),
  title: css({
    fontWeight: 700,
    marginBottom: '8px',
  }),
  subtitle: css({
    opacity: 0.9,
    fontWeight: 300,
  }),
  alert: css({
    marginBottom: '24px',
  }),
  moviesGrid: css({
    marginTop: '0px',
  }),
  loadingContainer: css({
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '60vh',
    gap: '16px',
  }),
  loadingText: css({
    color: 'text.secondary',
  }),
  emptyState: css({
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '40vh',
    textAlign: 'center',
  }),
  refreshButton: css({
    position: 'fixed',
    bottom: '24px',
    right: '24px',
    zIndex: 1000,
  }),
  loadingOverlay: css({
    position: 'fixed',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    zIndex: 2000,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderRadius: '50%',
    padding: '16px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  }),
};

export default memo(Reviews);
