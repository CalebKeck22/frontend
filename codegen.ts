
import type { CodegenConfig } from '@graphql-codegen/cli';

const config: CodegenConfig = {
  overwrite: true,
  schema: "http://localhost:3004/graphql",
  documents: "app/**/*.{graphql,tsx}",
  generates: {
    "src/generated/": {
      preset: "client",
      plugins: ["typescript", "typescript-operations"]
    },
    "./graphql.schema.json": {
      plugins: ["introspection"]
    }
  }
};

export default config;
