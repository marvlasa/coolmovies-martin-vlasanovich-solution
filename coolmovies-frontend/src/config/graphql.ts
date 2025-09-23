import { environment } from './environment';

/**
 * GraphQL configuration using validated environment variables
 */
export const GRAPHQL_CONFIG = {
  /** GraphQL endpoint URL */
  uri: environment.graphqlUrl,
  
  /** Schema URL for codegen */
  schemaUrl: environment.schemaUrl,
  
  /** Default query options */
  defaultOptions: {
    watchQuery: {
      errorPolicy: 'all' as const,
      fetchPolicy: 'cache-and-network' as const,
    },
    query: {
      errorPolicy: 'all' as const,
      fetchPolicy: 'cache-first' as const,
    },
  },
} as const;
