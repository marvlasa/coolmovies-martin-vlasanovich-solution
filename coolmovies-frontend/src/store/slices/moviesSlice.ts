import { createSlice, PayloadAction } from '@reduxjs/toolkit';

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

interface MoviesState {
  movies: Movie[];
  loading: boolean;
  error: string | null;
  selectedMovie: Movie | null;
}

const initialState: MoviesState = {
  movies: [],
  loading: false,
  error: null,
  selectedMovie: null,
};

const moviesSlice = createSlice({
  name: 'movies',
  initialState,
  reducers: {
    setMovies: (state, action: PayloadAction<Movie[]>) => {
      state.movies = action.payload;
      state.loading = false;
      state.error = null;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
      state.loading = false;
    },
    setSelectedMovie: (state, action: PayloadAction<Movie | null>) => {
      state.selectedMovie = action.payload;
    },
    addReviewToMovie: (state, action: PayloadAction<{ movieId: string; review: any }>) => {
      const movie = state.movies.find(m => m.id === action.payload.movieId);
      if (movie && movie.movieReviewsByMovieId) {
        movie.movieReviewsByMovieId.nodes.push(action.payload.review);
      }
    },
  },
});

export const { 
  setMovies, 
  setLoading, 
  setError, 
  setSelectedMovie, 
  addReviewToMovie 
} = moviesSlice.actions;

export default moviesSlice.reducer;
