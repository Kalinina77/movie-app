import { defineConfig } from "orval";

export default defineConfig({
  tmdb: {
    input: {
      target: "./openapi/tmdb-api.json",
    },
    output: {
      mode: "split",
      target: "./src/api/generated/tmdb.ts",
      schemas: "./src/api/generated/model",
      client: "fetch",
      override: {
        mutator: {
          path: "./src/api/mutator.ts",
          name: "customFetch",
        },
      },
    },
  },
});