import { GRAPHQL_CONFIG } from '../graphql';

describe('GraphQL Configuration', () => {
  it('has correct structure', () => {
    expect(GRAPHQL_CONFIG).toHaveProperty('uri');
    expect(GRAPHQL_CONFIG).toHaveProperty('schemaUrl');
    expect(GRAPHQL_CONFIG).toHaveProperty('defaultOptions');
  });

  it('has valid URI', () => {
    expect(typeof GRAPHQL_CONFIG.uri).toBe('string');
    expect(GRAPHQL_CONFIG.uri.length).toBeGreaterThan(0);
  });

  it('has valid schema URL', () => {
    expect(typeof GRAPHQL_CONFIG.schemaUrl).toBe('string');
    expect(GRAPHQL_CONFIG.schemaUrl.length).toBeGreaterThan(0);
  });

  it('has correct default options', () => {
    expect(GRAPHQL_CONFIG.defaultOptions).toEqual({
      watchQuery: {
        errorPolicy: 'all',
        fetchPolicy: 'cache-and-network',
      },
      query: {
        errorPolicy: 'all',
        fetchPolicy: 'cache-first',
      },
    });
  });

  it('uses environment configuration', () => {
    // The URI should come from environment variables
    expect(GRAPHQL_CONFIG.uri).toBeDefined();
    expect(GRAPHQL_CONFIG.schemaUrl).toBeDefined();
  });
});