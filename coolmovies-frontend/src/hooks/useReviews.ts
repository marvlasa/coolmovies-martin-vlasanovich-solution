import { useMutation, useQuery } from '@apollo/client';
import { useEffect } from 'react';
import { CREATE_MOVIE_REVIEW, GET_CURRENT_USER, GET_MOVIES } from '../graphql/queries';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import type { Movie } from '../store/slices/moviesSlice';
import { setSelectedMovie } from '../store/slices/moviesSlice';
import {
  reviewSubmittedSuccessfully,
  setDialogOpen,
  setSubmitError,
  setSubmitting,
} from '../store/slices/reviewsSlice';
import { setCurrentUser } from '../store/slices/userSlice';

const FALLBACK_USER_ID = '5f1e6707-7c3a-4acd-b11f-fd96096abd5a';

/** Encapsulates the Reviews page data flow: movie list, current user and review creation. */
export function useReviews() {
  const dispatch = useAppDispatch();
  const currentUser = useAppSelector((s) => s.user.currentUser);
  const selectedMovie = useAppSelector((s) => s.movies.selectedMovie);
  const reviewForm = useAppSelector((s) => s.reviews.reviewForm);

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

  const openDialog = (movie: Movie) => {
    dispatch(setSelectedMovie(movie));
    dispatch(setDialogOpen(true));
  };

  const submitReview = async () => {
    try {
      dispatch(setSubmitting(true));
      await createReview({
        variables: {
          input: {
            movieReview: {
              title: reviewForm.title,
              body: reviewForm.body,
              rating: reviewForm.rating,
              movieId: selectedMovie?.id,
              userReviewerId: currentUser?.id ?? FALLBACK_USER_ID,
            },
          },
        },
      });
      dispatch(reviewSubmittedSuccessfully());
    } catch (err) {
      console.error('Error creating review:', err);
      dispatch(setSubmitError(err instanceof Error ? err.message : 'Failed to create review'));
    }
  };

  const movies: Movie[] = data?.allMovies?.nodes ?? [];

  return { loading, error, movies, openDialog, submitReview };
}
