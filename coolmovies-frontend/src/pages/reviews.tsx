import { Alert, Box, Container, Grid, Typography } from '@mui/material';
import AddReviewDialog from '../components/AddReviewDialog';
import AmbientGlow from '../components/AmbientGlow';
import MovieCard from '../components/MovieCard';
import { useReviews } from '../hooks/useReviews';

export default function Reviews() {
  const { loading, error, movies, openDialog, submitReview } = useReviews();

  if (loading) {
    return (
      <Box sx={{ minHeight: '100vh', display: 'grid', placeItems: 'center', bgcolor: 'background.default' }}>
        <Typography variant="overline" sx={{ letterSpacing: '0.3em', color: 'primary.light' }}>
          Loading…
        </Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Container maxWidth="sm" sx={{ py: 8 }}>
        <Alert severity="error">{error.message ?? String(error)}</Alert>
      </Container>
    );
  }

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', position: 'relative', overflow: 'hidden' }}>
      <AmbientGlow fixed />

      <Container maxWidth="lg" sx={{ py: 8, position: 'relative', zIndex: 1 }}>
        <Box sx={{ textAlign: 'center', mb: 8 }}>
          <Typography variant="overline" component="p" sx={{ mb: 1.5, display: 'block' }}>
            Curated Cinema
          </Typography>
          <Typography variant="h3" component="h1" sx={{ mb: 2 }}>
            Movie Reviews
          </Typography>
          <Box
            sx={{
              width: 48,
              height: 2,
              mx: 'auto',
              borderRadius: 1,
              background: (t) => `linear-gradient(90deg, transparent, ${t.palette.primary.main}, transparent)`,
            }}
          />
        </Box>

        <Grid container spacing={3}>
          {movies.map((movie) => (
            <Grid item xs={12} md={6} lg={4} key={movie.id}>
              <MovieCard movie={movie} onAddReview={openDialog} />
            </Grid>
          ))}
        </Grid>
      </Container>

      <AddReviewDialog onSubmit={submitReview} />
    </Box>
  );
}
