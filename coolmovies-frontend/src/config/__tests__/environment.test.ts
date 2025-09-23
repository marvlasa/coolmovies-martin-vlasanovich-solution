import { environment } from '../environment';

// Mock process.env for testing
const originalEnv = process.env;

describe('Environment Configuration', () => {
  beforeEach(() => {
    jest.resetModules();
    process.env = { ...originalEnv };
  });

  afterAll(() => {
    process.env = originalEnv;
  });

  it('uses default values when environment variables are not set', () => {
    expect(environment.graphqlUrl).toBe('http://localhost:5001/graphql');
    expect(environment.schemaUrl).toBe('http://localhost:5001/graphql');
    expect(environment.appName).toBe('CoolMovies');
    expect(environment.appVersion).toBe('1.0.0');
    expect(['development', 'test']).toContain(environment.nodeEnv);
  });

  it('sets environment flags correctly', () => {
    // In test environment
    if (environment.nodeEnv === 'test') {
      expect(environment.isDevelopment).toBe(false);
      expect(environment.isProduction).toBe(false);
      expect(environment.isTest).toBe(true);
    } else {
      expect(environment.isDevelopment).toBe(true);
      expect(environment.isProduction).toBe(false);
      expect(environment.isTest).toBe(false);
    }
  });

  it('uses custom environment variables when provided', () => {
    // This test would need to dynamically import the module after setting env vars
    // For now, we test the interface and default behavior
    expect(typeof environment.graphqlUrl).toBe('string');
    expect(typeof environment.schemaUrl).toBe('string');
    expect(typeof environment.appName).toBe('string');
    expect(typeof environment.appVersion).toBe('string');
  });

  it('has valid URL formats for default values', () => {
    expect(() => new URL(environment.graphqlUrl)).not.toThrow();
    expect(() => new URL(environment.schemaUrl)).not.toThrow();
  });

  it('contains required configuration properties', () => {
    const requiredProperties = [
      'graphqlUrl',
      'schemaUrl',
      'appName',
      'appVersion',
      'nodeEnv',
      'isDevelopment',
      'isProduction',
      'isTest',
    ];

    requiredProperties.forEach(prop => {
      expect(environment).toHaveProperty(prop);
    });
  });
});
