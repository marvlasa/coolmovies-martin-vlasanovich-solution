import { gql } from '@apollo/client';

export const GET_MOVIES = gql`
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

export const GET_CURRENT_USER = gql`
  query CurrentUser {
    currentUser {
      id
      name
    }
  }
`;

export const CREATE_MOVIE_REVIEW = gql`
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
