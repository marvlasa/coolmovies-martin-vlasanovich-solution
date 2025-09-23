import { CodegenConfig } from '@graphql-codegen/cli';
import { GRAPHQL_CONFIG } from './src/config/graphql';

const config: CodegenConfig = {
  overwrite: true,
  schema: GRAPHQL_CONFIG.schemaUrl,
  documents: ['src/**/*.graphql', 'src/**/*.gql'],
  generates: {
    'src/generated/graphql.tsx': {
      plugins: [
        'typescript',
        'typescript-operations',
        'typescript-react-apollo',
      ],
    },
    'src/generated/graphql.schema.json': {
      plugins: ['introspection'],
    },
  },
  config: {
    inputValueDeprecation: true,
  },
};

export default config;
