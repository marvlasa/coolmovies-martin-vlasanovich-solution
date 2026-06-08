import { useQuery, useMutation, gql } from '@apollo/client';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from '../store';
import { setSelectedMovie } from '../store/slices/moviesSlice';
import {
  setReviewForm,
  setDialogOpen,
  setSubmitting,
  setSubmitError,
  reviewSubmittedSuccessfully,
} from '../store/slices/reviewsSlice';
import { setCurrentUser } from '../store/slices/userSlice';
import {
  Container,
  Typography,
  Card,
  CardContent,
  CardMedia,
  Grid,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  Rating,
  Box,
  Alert,
} from '@mui/material';

// ── GraphQL operations ──────────────────────────────────────────────────────

const GET_MOVIES = gql`
  query AllMovies {
    allMovies {
      nodes {
        id
        title
        imgUrl
        releaseDate
        movieDirectorByMovieDirectorId {
          id
          name
          age
        }
        movieReviewsByMovieId {
          nodes {
            id
            title
            body
            rating
            userByUserReviewerId {
              id
              name
            }
          }
        }
      }
    }
  }
`;

const GET_CURRENT_USER = gql`
  query CurrentUser {
    currentUser {
      id
      name
    }
  }
`;

const CREATE_MOVIE_REVIEW = gql`
  mutation CreateMovieReview($input: CreateMovieReviewInput!) {
    createMovieReview(input: $input) {
      movieReview {
        id
        title
        body
        rating
        movieByMovieId {
          id
          title
        }
        userByUserReviewerId {
          id
          name
        }
      }
    }
  }
`;

// ── Design tokens (inline, sourced from theme values) ───────────────────────

const t = {
  neutral850: '#111118',
  neutral800: '#18181f',
  neutral700: '#23232e',
  neutral400: '#8888a0',
  neutral200: '#c4c4d4',
  neutral100: '#e8e8f0',
  violet500: '#8b5cf6',
  violet400: '#a78bfa',
  amber400: '#fbbf24',
  hairlineSoft: 'rgba(255,255,255,0.04)',
  hairlineMedium: 'rgba(255,255,255,0.08)',
  hairlineBright: 'rgba(139,92,246,0.35)',
};

// ── Sub-components ───────────────────────────────────────────────────────────

interface ReviewCardProps {
  review: {
    id: string;
    title: string;
    body: string;
    rating: number;
    userByUserReviewerId?: { id: string; name: string } | null;
  };
}

function ReviewCard({ review }: ReviewCardProps) {
  return (
    <Box
      sx={{
        mt: 2,
        p: '16px 18px',
        bgcolor: t.neutral700,
        borderRadius: '12px',
        border: `1px solid ${t.hairlineSoft}`,
        transition: 'border-color 200ms ease',
        '&:hover': { borderColor: t.hairlineMedium },
      }}
    >
      <Typography
        variant="h6"
        sx={{
          fontSize: '0.95rem',
          fontWeight: 600,
          color: t.neutral100,
          mb: 0.5,
        }}
      >
        {review.title}
      </Typography>

      <Rating
        value={review.rating}
        readOnly
        size="small"
        sx={{ mb: 1 }}
      />

      <Typography
        variant="body2"
        sx={{ color: t.neutral200, lineHeight: 1.65, mb: 1.5 }}
      >
        {review.body}
      </Typography>

      {review.userByUserReviewerId && (
        <Typography variant="caption" sx={{ color: t.neutral400 }}>
          - {review.userByUserReviewerId.name}
        </Typography>
      )}
    </Box>
  );
}

interface MovieCardProps {
  movie: {
    id: string;
    title: string;
    imgUrl?: string | null;
    releaseDate?: string | null;
    movieDirectorByMovieDirectorId?: { id: string; name: string; age?: number } | null;
    movieReviewsByMovieId?: { nodes: ReviewCardProps['review'][] } | null;
  };
  onAddReview: (movie: any) => void;
}

function MovieCard({ movie, onAddReview }: MovieCardProps) {
  const reviews = movie.movieReviewsByMovieId?.nodes ?? [];
  const avgRating =
    reviews.length > 0
      ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
      : 0;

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
        {/* Release year chip */}
        {movie.releaseDate && (
          <Typography
            variant="overline"
            component="p"
            sx={{ mb: 0.5, display: 'block' }}
          >
            {new Date(movie.releaseDate).getFullYear()}
          </Typography>
        )}

        <Typography variant="h5" gutterBottom sx={{ lineHeight: 1.25 }}>
          {movie.title}
        </Typography>

        {movie.movieDirectorByMovieDirectorId && (
          <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1.5 }}>
            Director: {movie.movieDirectorByMovieDirectorId.name}
          </Typography>
        )}

        {/* Rating row */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
          <Rating value={avgRating} readOnly precision={0.1} size="small" />
          <Typography variant="body2" sx={{ color: t.neutral400 }}>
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

        {/* Review list */}
        {reviews.map((review) => (
          <ReviewCard key={review.id} review={review} />
        ))}
      </CardContent>
    </Card>
  );
}

// ── Page ─────────────────────────────────────────────────────────────────────

export default function Reviews() {
  const dispatch = useDispatch<AppDispatch>();
  const selectedMovie = useSelector((state: RootState) => (state as any).movies.selectedMovie);
  const reviewForm = useSelector((state: RootState) => (state as any).reviews.reviewForm);
  const isDialogOpen = useSelector((state: RootState) => (state as any).reviews.isDialogOpen);
  const submitting = useSelector((state: RootState) => (state as any).reviews.submitting);
  const submitError = useSelector((state: RootState) => (state as any).reviews.submitError);
  const currentUser = useSelector((state: RootState) => (state as any).user.currentUser);

  const { loading, error, data } = useQuery(GET_MOVIES);
  const { data: currentUserData } = useQuery(GET_CURRENT_USER);
  const [createReview] = useMutation(CREATE_MOVIE_REVIEW, {
    refetchQueries: [{ query: GET_MOVIES }],
  });

  useEffect(() => {
    if (currentUserData?.currentUser && !currentUser) {
      dispatch(setCurrentUser(currentUserData.currentUser));
    }
  }, [currentUserData?.currentUser, currentUser, dispatch]);

  const handleAddReview = (movie: any) => {
    dispatch(setSelectedMovie(movie));
    dispatch(setDialogOpen(true));
  };

  const handleSubmitReview = async () => {
    try {
      dispatch(setSubmitting(true));
      const currentUserId = currentUser?.id ?? '5f1e6707-7c3a-4acd-b11f-fd96096abd5a';

      await createReview({
        variables: {
          input: {
            movieReview: {
              title: reviewForm.title,
              body: reviewForm.body,
              rating: reviewForm.rating,
              movieId: selectedMovie?.id,
              userReviewerId: currentUserId,
            },
          },
        },
      });

      dispatch(reviewSubmittedSuccessfully());
    } catch (err) {
      console.error('Error creating review:', err);
      dispatch(
        setSubmitError(
          err instanceof Error ? err.message : 'Failed to create review'
        )
      );
    }
  };

  // ── Loading / error states ──────────────────────────────────────────────

  if (loading) {
    return (
      <Box
        sx={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          bgcolor: 'background.default',
        }}
      >
        <Typography variant="overline" sx={{ letterSpacing: '0.3em', color: t.violet400 }}>
          Loading…
        </Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Container maxWidth="sm" sx={{ py: 8 }}>
        <Alert severity="error">
          {typeof error === 'object' && 'message' in error ? (error as any).message : String(error)}
        </Alert>
      </Container>
    );
  }

  const movies = data?.allMovies?.nodes ?? [];

  // ── Render ──────────────────────────────────────────────────────────────

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', position: 'relative', overflow: 'hidden' }}>
      {/* Ambient glow */}
      <Box
        aria-hidden
        sx={{
          position: 'fixed',
          top: '-15%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: 900,
          height: 600,
          borderRadius: '50%',
          background: 'radial-gradient(ellipse at center, rgba(139,92,246,0.09) 0%, transparent 70%)',
          filter: 'blur(60px)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      <Container maxWidth="lg" sx={{ py: 8, position: 'relative', zIndex: 1 }}>
        {/* Page header */}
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
              background: `linear-gradient(90deg, transparent, ${t.violet500}, transparent)`,
              mx: 'auto',
              borderRadius: 1,
            }}
          />
        </Box>

        {/* Movie grid */}
        <Grid container spacing={3}>
          {movies.map((movie: any) => (
            <Grid item xs={12} md={6} lg={4} key={movie.id}>
              <MovieCard movie={movie} onAddReview={handleAddReview} />
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Add-review dialog */}
      <Dialog
        open={isDialogOpen}
        onClose={() => dispatch(setDialogOpen(false))}
        maxWidth="sm"
        fullWidth
        aria-labelledby="add-review-dialog-title"
        aria-describedby="add-review-dialog-description"
      >
        <DialogTitle id="add-review-dialog-title">
          Add Review for {selectedMovie?.title}
        </DialogTitle>

        <DialogContent id="add-review-dialog-description">
          {submitError && (
            <Alert severity="error" sx={{ mb: 2.5 }}>
              {submitError}
            </Alert>
          )}

          <TextField
            fullWidth
            label="Review Title"
            value={reviewForm.title}
            onChange={(e) => dispatch(setReviewForm({ title: e.target.value }))}
            sx={{ mb: 2.5, mt: 0.5 }}
            disabled={submitting}
          />

          <Box sx={{ mb: 2.5 }}>
            <Typography
              component="legend"
              id="rating-label"
              sx={{ fontSize: '0.8rem', color: t.neutral400, mb: 1, letterSpacing: '0.06em', textTransform: 'uppercase' }}
            >
              Rating
            </Typography>
            <Rating
              value={reviewForm.rating}
              onChange={(_, value) => dispatch(setReviewForm({ rating: value ?? 0 }))}
              aria-labelledby="rating-label"
              name="movie-rating"
              disabled={submitting}
            />
          </Box>

          <TextField
            fullWidth
            multiline
            rows={4}
            label="Review"
            value={reviewForm.body}
            onChange={(e) => dispatch(setReviewForm({ body: e.target.value }))}
            sx={{ mb: 3 }}
            disabled={submitting}
          />

          <Box sx={{ display: 'flex', gap: 1.5 }}>
            <Button
              variant="contained"
              onClick={handleSubmitReview}
              disabled={!reviewForm.title || !reviewForm.body || reviewForm.rating === 0 || submitting}
            >
              {submitting ? 'Submitting…' : 'Submit Review'}
            </Button>
            <Button
              variant="outlined"
              onClick={() => dispatch(setDialogOpen(false))}
              disabled={submitting}
            >
              Cancel
            </Button>
          </Box>
        </DialogContent>
      </Dialog>
    </Box>
  );
}
