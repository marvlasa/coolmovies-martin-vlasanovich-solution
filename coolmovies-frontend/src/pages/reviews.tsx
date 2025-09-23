import { useQuery, useMutation, gql } from '@apollo/client';
import { useState } from 'react';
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
  const { loading, error, data } = useQuery(GET_MOVIES);
  const { data: currentUserData } = useQuery(GET_CURRENT_USER);
  const [createReview] = useMutation(CREATE_MOVIE_REVIEW, {
    refetchQueries: [{ query: GET_MOVIES }],
  });

  const [openDialog, setOpenDialog] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState<any>(null);
  const [reviewForm, setReviewForm] = useState({
    title: '',
    body: '',
    rating: 0
  });

  const handleAddReview = (movie: any) => {
    setSelectedMovie(movie);
    setOpenDialog(true);
  };

  const handleSubmitReview = async () => {
    try {
      const currentUserId = currentUserData?.currentUser?.id || "5f1e6707-7c3a-4acd-b11f-fd96096abd5a"; // Fallback a Chrono
      
      await createReview({
        variables: {
          input: {
            movieReview: {
              title: reviewForm.title,
              body: reviewForm.body,
              rating: reviewForm.rating,
              movieId: selectedMovie.id,
              userReviewerId: currentUserId,
            }
          }
        }
      });
      
      setOpenDialog(false);
      setReviewForm({ title: '', body: '', rating: 0 });
    } catch (err) {
      console.error('Error creating review:', err);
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
        open={openDialog} 
        onClose={() => setOpenDialog(false)} 
        maxWidth="sm" 
        fullWidth
        aria-labelledby="add-review-dialog-title"
        aria-describedby="add-review-dialog-description"
      >
        <DialogTitle id="add-review-dialog-title">
          Add Review for {selectedMovie?.title}
        </DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            label="Review Title"
            value={reviewForm.title}
            onChange={(e) => setReviewForm(prev => ({ ...prev, title: e.target.value }))}
            sx={{ mb: 2, mt: 1 }}
          />
          
          <Box sx={{ mb: 2 }}>
            <Typography component="legend" id="rating-label">Rating</Typography>
            <Rating
              value={reviewForm.rating}
              onChange={(_, value) => setReviewForm(prev => ({ ...prev, rating: value || 0 }))}
              aria-labelledby="rating-label"
              name="movie-rating"
            />
          </Box>

          <TextField
            fullWidth
            multiline
            rows={4}
            label="Review"
            value={reviewForm.body}
            onChange={(e) => setReviewForm(prev => ({ ...prev, body: e.target.value }))}
            sx={{ mb: 2 }}
          />

          <Button 
            variant="contained" 
            onClick={handleSubmitReview}
            disabled={!reviewForm.title || !reviewForm.body || reviewForm.rating === 0}
          >
            Submit Review
          </Button>
        </DialogContent>
    </Dialog>
  </Container>
);
}
