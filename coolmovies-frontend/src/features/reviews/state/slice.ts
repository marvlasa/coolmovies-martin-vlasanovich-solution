import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Movie {
  id: string;
  title: string;
  imgUrl?: string;
  releaseDate?: string;
  movieDirectorByDirectorId?: {
    id: string;
    name: string;
  };
  movieReviewsByMovieId?: {
    nodes: MovieReview[];
  };
}

export interface MovieReview {
  id: string;
  title: string;
  body: string;
  rating: number;
  userByUserReviewerId?: {
    id: string;
    name: string;
  };
}

export interface CreateReviewInput {
  movieId: string;
  title: string;
  body: string;
  rating: number;
  userId: string;
}

interface ReviewsState {
  movies: Movie[];
  loading: boolean;
  error?: string;
  submittingReview: boolean;
  reviewSubmissionError?: string;
}

const initialState: ReviewsState = {
  movies: [],
  loading: false,
  submittingReview: false,
};

export const slice = createSlice({
  initialState,
  name: 'reviews',
  reducers: {
    fetchMovies: (state) => {
      state.loading = true;
      state.error = undefined;
    },
    fetchMoviesSuccess: (state, action: PayloadAction<{ movies: Movie[] }>) => {
      state.loading = false;
      state.movies = action.payload.movies;
      state.error = undefined;
    },
    fetchMoviesError: (state, action: PayloadAction<{ error: string }>) => {
      state.loading = false;
      state.error = action.payload.error;
    },
    submitReview: (state, action: PayloadAction<CreateReviewInput>) => {
      state.submittingReview = true;
      state.reviewSubmissionError = undefined;
    },
    submitReviewSuccess: (state, action: PayloadAction<{ movieReview: MovieReview & { movieByMovieId: { id: string } } }>) => {
      state.submittingReview = false;
      state.reviewSubmissionError = undefined;
      
      // Update the specific movie with the new review
      const movieId = action.payload.movieReview.movieByMovieId.id;
      const movieIndex = state.movies.findIndex(movie => movie.id === movieId);
      if (movieIndex !== -1) {
        if (!state.movies[movieIndex].movieReviewsByMovieId) {
          state.movies[movieIndex].movieReviewsByMovieId = { nodes: [] };
        }
        state.movies[movieIndex].movieReviewsByMovieId!.nodes.push(action.payload.movieReview);
      }
    },
    submitReviewError: (state, action: PayloadAction<{ error: string }>) => {
      state.submittingReview = false;
      state.reviewSubmissionError = action.payload.error;
    },
    clearErrors: (state) => {
      state.error = undefined;
      state.reviewSubmissionError = undefined;
    },
  },
});

export const { actions } = slice;
export type SliceAction = typeof actions;
export default slice.reducer;
