import { ApolloClient, InMemoryCache, from } from '@apollo/client';
import { MockedProvider } from '@apollo/client/testing';
import { onError } from '@apollo/client/link/error';

/**
 * Create a mock Apollo Client for testing
 */
export const createMockClient = () => {
  const errorLink = onError(({ graphQLErrors, networkError }) => {
    if (graphQLErrors) {
      graphQLErrors.forEach(({ message, locations, path }) =>
        console.log(
          `[GraphQL error]: Message: ${message}, Location: ${locations}, Path: ${path}`
        )
      );
    }
    if (networkError) console.log(`[Network error]: ${networkError}`);
  });

  return new ApolloClient({
    link: from([errorLink]),
    cache: new InMemoryCache({
      typePolicies: {
        Movie: {
          fields: {
            movieReviewsByMovieId: {
              merge(existing = { nodes: [] }, incoming) {
                return incoming;
              },
            },
          },
        },
      },
    }),
    defaultOptions: {
      watchQuery: {
        errorPolicy: 'all',
      },
      query: {
        errorPolicy: 'all',
      },
    },
  });
};

/**
 * Mock GraphQL queries for testing
 */
export const mockQueries = {
  GET_MOVIES: `
    query GetMovies {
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
  `,
  
  CREATE_REVIEW: `
    mutation CreateReview($input: CreateMovieReviewInput!) {
      createMovieReview(input: $input) {
        movieReview {
          id
          title
          body
          rating
          movieId
          userReviewerId
        }
      }
    }
  `,
};

/**
 * Mock responses for GraphQL queries
 */
export const mockResponses = {
  movies: {
    allMovies: {
      nodes: [
        {
          id: '1',
          title: 'The Shawshank Redemption',
          imgUrl: 'https://example.com/shawshank.jpg',
          releaseDate: '1994-09-23',
          movieDirectorByMovieDirectorId: {
            id: '1',
            name: 'Frank Darabont',
            age: 64,
          },
          movieReviewsByMovieId: {
            nodes: [
              {
                id: '1',
                title: 'Masterpiece',
                body: 'One of the greatest films ever made.',
                rating: 5,
                userByUserReviewerId: {
                  id: '1',
                  name: 'Movie Lover',
                },
              },
            ],
          },
        },
        {
          id: '2',
          title: 'The Godfather',
          imgUrl: 'https://example.com/godfather.jpg',
          releaseDate: '1972-03-24',
          movieDirectorByMovieDirectorId: {
            id: '2',
            name: 'Francis Ford Coppola',
            age: 84,
          },
          movieReviewsByMovieId: {
            nodes: [],
          },
        },
      ],
    },
  },
  
  createReview: {
    createMovieReview: {
      movieReview: {
        id: '2',
        title: 'Great movie!',
        body: 'I really enjoyed this film.',
        rating: 4,
        movieId: '1',
        userReviewerId: '1',
      },
    },
  },
};

/**
 * Create mocked GraphQL operations for testing
 */
export const createMockedOperations = (customMocks: any[] = []) => {
  const defaultMocks = [
    {
      request: {
        query: mockQueries.GET_MOVIES,
      },
      result: {
        data: mockResponses.movies,
      },
    },
    {
      request: {
        query: mockQueries.CREATE_REVIEW,
        variables: {
          input: {
            movieReview: {
              title: 'Great movie!',
              body: 'I really enjoyed this film.',
              rating: 4,
              movieId: '1',
              userReviewerId: '1',
            },
          },
        },
      },
      result: {
        data: mockResponses.createReview,
      },
    },
  ];

  return [...defaultMocks, ...customMocks];
};