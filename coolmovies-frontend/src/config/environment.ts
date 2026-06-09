/**
 * Environment configuration.
 * Only the values actually consumed by the app are exposed.
 */
const DEFAULT_GRAPHQL_URL = 'http://localhost:5001/graphql';

export const environment = {
  /** GraphQL API endpoint. */
  graphqlUrl: process.env.NEXT_PUBLIC_GRAPHQL_URL || DEFAULT_GRAPHQL_URL,
  /** Schema URL used by codegen. */
  schemaUrl: process.env.CODEGEN_SCHEMA_PATH || DEFAULT_GRAPHQL_URL,
};
