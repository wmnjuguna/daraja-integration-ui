import { defineConfig } from "@hey-api/openapi-ts";

export default defineConfig({
  input: {
    path: "./openapi/daraja.openapi.json",
  },
  output: {
    path: "src/lib/api-client",
  },
  plugins: [
    "@hey-api/typescript",
    "@hey-api/client-fetch",
    "zod",
    {
      name: "@hey-api/sdk",
      validator: "zod",
    },
    {
      name: "@tanstack/react-query",
      useQuery: true,
    },
  ],
});
