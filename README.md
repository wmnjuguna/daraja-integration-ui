# daraja-ui

Initialized with:

- Next.js `16.1.6`
- React `19.2.4`
- next-auth `4.24.13`
- Tailwind CSS `4.1.18`
- shadcn/ui (initialized with `components.json`)
- Hey API `@hey-api/openapi-ts` `0.92.3`
- Biome `2.3.14` for lint/format
- Vitest `4.0.18` + Testing Library for tests

## Run locally

1. Install dependencies:

```bash
pnpm install
```

2. Create local env file and set the auth secret:

```bash
cp .env.example .env.local
```

3. Start dev server:

```bash
pnpm dev
```

Open `http://localhost:3000`.

## NextAuth Keycloak login

An App Router auth route is configured at `src/app/api/auth/[...nextauth]/route.ts`.

Set the following variables in `.env.local`:

- `KEYCLOAK_CLIENT_ID`
- `KEYCLOAK_CLIENT_SECRET`
- `KEYCLOAK_ISSUER`
- `NEXTAUTH_SECRET`
- `NEXTAUTH_URL`

## Hey API codegen

Config file: `openapi-ts.config.ts`.

Generate client code:

```bash
pnpm codegen:api
```

## Quality checks

Run lint checks:

```bash
pnpm lint
```

Auto-fix lint/format issues:

```bash
pnpm lint:fix
```

Run type checks:

```bash
pnpm typecheck
```

Run tests:

```bash
pnpm test
```
