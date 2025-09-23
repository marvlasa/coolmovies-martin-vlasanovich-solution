/**
 * Environment configuration with validation
 * Centralizes all environment variables with proper typing
 */

export interface EnvironmentConfig {
  /** GraphQL API URL */
  graphqlUrl: string;
  /** Schema URL for codegen */
  schemaUrl: string;
  /** Application name */
  appName: string;
  /** Application version */
  appVersion: string;
  /** Environment mode */
  nodeEnv: 'development' | 'production' | 'test';
  /** Enable development features */
  isDevelopment: boolean;
  /** Enable production optimizations */
  isProduction: boolean;
  /** Enable test mode */
  isTest: boolean;
}

/**
 * Get environment variable with validation
 */
const getEnvVar = (key: string, defaultValue?: string): string => {
  const value = process.env[key];
  if (!value && !defaultValue) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value || defaultValue!;
};

/**
 * Validated environment configuration
 */
export const environment: EnvironmentConfig = {
  // Frontend should call the Next.js rewrite at /graphql; destination is configured by env
  graphqlUrl: getEnvVar('NEXT_PUBLIC_GRAPHQL_URL', '/graphql'),
  schemaUrl: getEnvVar('CODEGEN_SCHEMA_PATH', 'http://localhost:5001/graphql'),
  appName: getEnvVar('NEXT_PUBLIC_APP_NAME', 'CoolMovies'),
  appVersion: getEnvVar('NEXT_PUBLIC_APP_VERSION', '1.0.0'),
  nodeEnv: (getEnvVar('NODE_ENV', 'development') as any),
  isDevelopment: getEnvVar('NODE_ENV', 'development') === 'development',
  isProduction: getEnvVar('NODE_ENV', 'development') === 'production',
  isTest: getEnvVar('NODE_ENV', 'development') === 'test',
};

/**
 * Validate environment configuration on module load
 */
const validateEnvironment = () => {
  const errors: string[] = [];

  // Validate GraphQL URL format
  const graphqlUrl = environment.graphqlUrl;
  const isAbsoluteUrl = /^(https?:)?\/\//i.test(graphqlUrl);
  const isRelativePath = graphqlUrl.startsWith('/');
  if (!isAbsoluteUrl && !isRelativePath) {
    errors.push(`Invalid NEXT_PUBLIC_GRAPHQL_URL: ${graphqlUrl} (must be absolute URL or start with '/')`);
  }

  // Validate schema URL format
  try {
    new URL(environment.schemaUrl);
  } catch {
    errors.push(`Invalid CODEGEN_SCHEMA_PATH: ${environment.schemaUrl}`);
  }

  // Validate node environment
  const validEnvs = ['development', 'production', 'test'];
  if (!validEnvs.includes(environment.nodeEnv)) {
    errors.push(`Invalid NODE_ENV: ${environment.nodeEnv}. Must be one of: ${validEnvs.join(', ')}`);
  }

  if (errors.length > 0) {
    console.error('Environment validation errors:');
    errors.forEach(error => console.error(`  - ${error}`));
    
    if (environment.isProduction) {
      throw new Error('Invalid environment configuration in production');
    }
  }
};

// Validate on load (only in browser/server, not during build)
if (typeof window !== 'undefined' || typeof process !== 'undefined') {
  validateEnvironment();
}
