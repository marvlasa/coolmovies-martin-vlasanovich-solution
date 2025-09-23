import { actions, default as reviewsReducer } from '../slice';
import type { Movie, MovieReview } from '../slice';

const mockMovie: Movie = {
  id: '1',
  title: 'Test Movie',
  imgUrl: 'http://example.com/image.jpg',
  releaseDate: '2023-01-01',
  movieDirectorByDirectorId: {
    id: '1',
    name: 'Test Director',
  },
  movieReviewsByMovieId: {
    nodes: [],
  },
};

const mockReview: MovieReview = {
  id: '1',
  title: 'Great Movie!',
  body: 'This movie was fantastic.',
  rating: 5,
  userByUserReviewerId: {
    id: '1',
    name: 'Test User',
  },
};

describe('reviews slice', () => {
  const initialState = {
    movies: [],
    loading: false,
    submittingReview: false,
  };

  it('should return the initial state', () => {
    expect(reviewsReducer(undefined, { type: undefined })).toEqual(initialState);
  });

  it('should handle fetchMovies', () => {
    const action = actions.fetchMovies();
    const state = reviewsReducer(initialState, action);
    
    expect(state.loading).toBe(true);
    expect(state.error).toBeUndefined();
  });

  it('should handle fetchMoviesSuccess', () => {
    const movies = [mockMovie];
    const action = actions.fetchMoviesSuccess({ movies });
    const state = reviewsReducer(
      { ...initialState, loading: true },
      action
    );
    
    expect(state.loading).toBe(false);
    expect(state.movies).toEqual(movies);
    expect(state.error).toBeUndefined();
  });

  it('should handle fetchMoviesError', () => {
    const error = 'Failed to fetch movies';
    const action = actions.fetchMoviesError({ error });
    const state = reviewsReducer(
      { ...initialState, loading: true },
      action
    );
    
    expect(state.loading).toBe(false);
    expect(state.error).toBe(error);
  });

  it('should handle submitReview', () => {
    const reviewData = {
      movieId: '1',
      title: 'Test Review',
      body: 'Test body',
      rating: 4,
      userId: '1',
    };
    const action = actions.submitReview(reviewData);
    const state = reviewsReducer(initialState, action);
    
    expect(state.submittingReview).toBe(true);
    expect(state.reviewSubmissionError).toBeUndefined();
  });

  it('should handle submitReviewSuccess', () => {
    const movieReview = {
      ...mockReview,
      movieByMovieId: { id: '1' },
    };
    const action = actions.submitReviewSuccess({ movieReview });
    const state = reviewsReducer(
      {
        ...initialState,
        submittingReview: true,
        movies: [mockMovie],
      },
      action
    );
    
    expect(state.submittingReview).toBe(false);
    expect(state.reviewSubmissionError).toBeUndefined();
    expect(state.movies[0].movieReviewsByMovieId?.nodes).toContain(movieReview);
  });

  it('should handle submitReviewError', () => {
    const error = 'Failed to submit review';
    const action = actions.submitReviewError({ error });
    const state = reviewsReducer(
      { ...initialState, submittingReview: true },
      action
    );
    
    expect(state.submittingReview).toBe(false);
    expect(state.reviewSubmissionError).toBe(error);
  });

  it('should handle clearErrors', () => {
    const action = actions.clearErrors();
    const state = reviewsReducer(
      {
        ...initialState,
        error: 'Some error',
        reviewSubmissionError: 'Some review error',
      },
      action
    );
    
    expect(state.error).toBeUndefined();
    expect(state.reviewSubmissionError).toBeUndefined();
  });
});
