describe('Environment Configuration', () => {
  const originalEnv = process.env;

  beforeEach(() => {
    jest.resetModules();
    process.env = { ...originalEnv } as any;
  });

  afterAll(() => {
    process.env = originalEnv;
  });

  it('uses defaults when env variables are not set', async () => {
    const { environment } = await import('../environment');
    expect(environment.graphqlUrl).toBe('/graphql');
    expect(environment.schemaUrl).toBe('http://localhost:5001/graphql');
    expect(environment.appName).toBe('CoolMovies');
    expect(environment.appVersion).toBe('1.0.0');
    expect(['development', 'test']).toContain(environment.nodeEnv);
  });

  it('accepts absolute GraphQL URL', async () => {
    process.env.NEXT_PUBLIC_GRAPHQL_URL = 'http://example.com/graphql';
    const { environment } = await import('../environment');
    expect(environment.graphqlUrl).toBe('http://example.com/graphql');
  });

  it('validates schema URL format', async () => {
    process.env.CODEGEN_SCHEMA_PATH = 'http://localhost:5001/graphql';
    const { environment } = await import('../environment');
    expect(() => new URL(environment.schemaUrl)).not.toThrow();
  });

  it('sets environment flags correctly', async () => {
    process.env.NODE_ENV = 'test';
    const { environment } = await import('../environment');
    expect(environment.isDevelopment).toBe(false);
    expect(environment.isProduction).toBe(false);
    expect(environment.isTest).toBe(true);
  });
});
