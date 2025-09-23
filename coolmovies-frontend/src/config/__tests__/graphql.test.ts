import { GRAPHQL_CONFIG } from '../graphql';

describe('GraphQL Config', () => {
  it('should have correct structure', () => {
    expect(GRAPHQL_CONFIG).toHaveProperty('uri');
    expect(GRAPHQL_CONFIG).toHaveProperty('schemaUrl');
    expect(GRAPHQL_CONFIG).toHaveProperty('defaultOptions');
  });

  it('should have default URI when env var is not set', () => {
    expect(GRAPHQL_CONFIG.uri).toBeDefined();
    expect(typeof GRAPHQL_CONFIG.uri).toBe('string');
  });

  it('should have correct default options', () => {
    expect(GRAPHQL_CONFIG.defaultOptions).toHaveProperty('watchQuery');
    expect(GRAPHQL_CONFIG.defaultOptions).toHaveProperty('query');
    
    expect(GRAPHQL_CONFIG.defaultOptions.watchQuery.errorPolicy).toBe('all');
    expect(GRAPHQL_CONFIG.defaultOptions.watchQuery.fetchPolicy).toBe('cache-and-network');
    
    expect(GRAPHQL_CONFIG.defaultOptions.query.errorPolicy).toBe('all');
    expect(GRAPHQL_CONFIG.defaultOptions.query.fetchPolicy).toBe('cache-first');
  });
});
