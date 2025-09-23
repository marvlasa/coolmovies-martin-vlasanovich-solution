import { useQuery, useMutation, gql } from '@apollo/client';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from '../store';
import {
  setSelectedMovie
} from '../store/slices/moviesSlice';
import {
  setReviewForm,
  setDialogOpen,
  setSubmitting,
  setSubmitError,
  reviewSubmittedSuccessfully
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
  Alert
} from '@mui/material';

// GraphQL Query para obtener películas y reviews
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

  // Store current user in Redux when available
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
      const currentUserId = currentUser?.id || "5f1e6707-7c3a-4acd-b11f-fd96096abd5a"; // Fallback a Chrono
      
      const result = await createReview({
        variables: {
          input: {
            movieReview: {
              title: reviewForm.title,
              body: reviewForm.body,
              rating: reviewForm.rating,
              movieId: selectedMovie?.id,
              userReviewerId: currentUserId,
            }
          }
        }
      });
      
      // Review will be updated via GraphQL refetch
      
      dispatch(reviewSubmittedSuccessfully());
    } catch (err) {
      console.error('Error creating review:', err);
      dispatch(setSubmitError(err instanceof Error ? err.message : 'Failed to create review'));
    }
  };

  if (loading) return <Container><Typography>Loading...</Typography></Container>;
  if (error) return <Container><Alert severity="error">Error: {typeof error === 'object' && error !== null && 'message' in error ? (error as any).message : String(error)}</Alert></Container>;

  const movies = data?.allMovies?.nodes || [];

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h3" component="h1" gutterBottom align="center">
        Movie Reviews
      </Typography>
      
      <Grid container spacing={3}>
        {movies.map((movie: any) => {
          const reviews = movie.movieReviewsByMovieId?.nodes || [];
          const avgRating = reviews.length > 0 
            ? reviews.reduce((sum: number, r: any) => sum + r.rating, 0) / reviews.length 
            : 0;

          return (
            <Grid item xs={12} md={6} lg={4} key={movie.id}>
              <Card>
                <CardMedia
                  component="img"
                  height="300"
                  image={movie.imgUrl || '/placeholder.jpg'}
                  alt={`Movie poster for ${movie.title}`}
                />
                <CardContent>
                  <Typography variant="h5" gutterBottom>
                    {movie.title}
                  </Typography>
                  
                  {movie.movieDirectorByMovieDirectorId && (
                    <Typography variant="subtitle2" color="text.secondary">
                      Director: {movie.movieDirectorByMovieDirectorId.name}
                    </Typography>
                  )}

                  <Box sx={{ my: 1 }}>
                    <Rating value={avgRating} readOnly precision={0.1} />
                    <Typography variant="body2">
                      {reviews.length} review{reviews.length !== 1 ? 's' : ''}
                    </Typography>
                  </Box>

                  <Button
                    variant="contained"
                    onClick={() => handleAddReview(movie)}
                    sx={{ mr: 1, mb: 2 }}
                    aria-label={`Add review for ${movie.title}`}
                  >
                    Add Review
                  </Button>

                  {/* Lista de reviews */}
                  {reviews.map((review: any) => (
                    <Box key={review.id} sx={{ mt: 2, p: 2, bgcolor: 'grey.100', borderRadius: 1 }}>
                      <Typography variant="h6">{review.title}</Typography>
                      <Rating value={review.rating} readOnly size="small" />
                      <Typography variant="body2" sx={{ mt: 1 }}>
                        {review.body}
                      </Typography>
                      {review.userByUserReviewerId && (
                        <Typography variant="caption" color="text.secondary">
                          - {review.userByUserReviewerId.name}
                        </Typography>
                      )}
                    </Box>
                  ))}
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>

      {/* Dialog para agregar review */}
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
        <DialogContent>
          {submitError && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {submitError}
            </Alert>
          )}
          <TextField
            fullWidth
            label="Review Title"
            value={reviewForm.title}
            onChange={(e) => dispatch(setReviewForm({ title: e.target.value }))}
            sx={{ mb: 2, mt: 1 }}
            disabled={submitting}
          />
          
          <Box sx={{ mb: 2 }}>
            <Typography component="legend" id="rating-label">Rating</Typography>
            <Rating
              value={reviewForm.rating}
              onChange={(_, value) => dispatch(setReviewForm({ rating: value || 0 }))}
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
            sx={{ mb: 2 }}
            disabled={submitting}
          />

          <Button 
            variant="contained" 
            onClick={handleSubmitReview}
            disabled={!reviewForm.title || !reviewForm.body || reviewForm.rating === 0 || submitting}
          >
            {submitting ? 'Submitting...' : 'Submit Review'}
          </Button>
        </DialogContent>
    </Dialog>
  </Container>
);
}
