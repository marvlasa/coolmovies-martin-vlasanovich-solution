import { combineEpics } from 'redux-observable';
import { fetchMoviesEpic, submitReviewEpic } from './epics';

export { default as reviewsReducer } from './slice';
export { actions as reviewsActions } from './slice';
export type { Movie, MovieReview, CreateReviewInput } from './slice';

export const reviewsEpics = combineEpics(
  fetchMoviesEpic,
  submitReviewEpic
);
