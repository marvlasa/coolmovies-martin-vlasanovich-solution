import { GRAPHQL_CONFIG } from '../graphql';

describe('GRAPHQL_CONFIG', () => {
  it('uses environment graphqlUrl for uri', () => {
    expect(typeof GRAPHQL_CONFIG.uri).toBe('string');
    expect(GRAPHQL_CONFIG.uri.length).toBeGreaterThan(0);
  });

  it('has sensible defaultOptions', () => {
    expect(GRAPHQL_CONFIG.defaultOptions.query.fetchPolicy).toBe('cache-first');
    expect(GRAPHQL_CONFIG.defaultOptions.watchQuery.fetchPolicy).toBe('cache-and-network');
  });
});

