# Repository Guidelines

## Project Structure & Module Organization
This repository is a `pnpm`-managed Next.js 16 App Router project.

- `src/app/`: routes, layouts, and global styles (`globals.css`).
- `src/app/api/auth/[...nextauth]/route.ts`: NextAuth API route.
- `src/components/ui/`: shadcn/ui components (for example `button.tsx`).
- `src/lib/`: shared utilities and auth config (`auth.ts`, `utils.ts`).
- `src/**/*.test.ts(x)`: unit tests colocated with source.
- `public/`: static assets.
- Root config files: `biome.jsonc`, `vitest.config.ts`, `openapi-ts.config.ts`, `tsconfig.json`.

## Build, Test, and Development Commands
Use `pnpm` for all scripts:

- `pnpm dev`: start local dev server.
- `pnpm build`: production build.
- `pnpm start`: run production server.
- `pnpm lint`: run Biome checks.
- `pnpm lint:fix`: auto-fix lint/format issues.
- `pnpm format`: format code with Biome.
- `pnpm typecheck`: run TypeScript checks.
- `pnpm test` / `pnpm test:watch`: run Vitest once / watch mode.
- `pnpm check`: lint + typecheck + test.
- `pnpm codegen:api`: generate API client with Hey API.

## Coding Style & Naming Conventions
- Language: TypeScript with strict mode.
- Formatting/linting: Biome (`biome.jsonc`) with spaces, semicolons, and double quotes.
- Use path alias `@/*` for imports from `src/`.
- Components: `PascalCase` exports; file names are typically lowercase (for example `button.tsx` in shadcn style).
- Keep modules focused; put shared helpers in `src/lib/`.

## Testing Guidelines
- Framework: Vitest + Testing Library (`jsdom` environment).
- Test files: `*.test.ts` or `*.test.tsx` under `src/`.
- Prefer behavior-focused assertions and small unit tests for utilities/components.
- Run `pnpm check` before opening a PR.

## Commit & Pull Request Guidelines
- Always create or checkout the correct branch before starting work (for example `main` or a task branch like `feat/auth-setup`).
- Commit after every completed task.
- Commit messages must strictly follow Conventional Commits (for example `feat(ui): add paybill configuration dashboard`).
- Keep each commit scoped to one logical change.
- PRs should include:
  - what changed and why,
  - test evidence (`pnpm check` output),
  - screenshots/GIFs for UI changes,
  - linked issue/ticket when applicable.

## Security & Configuration Tips
- Copy `.env.example` to `.env.local` and set `NEXTAUTH_SECRET`.
- Do not commit secrets or real credentials.
- The included credentials provider is demo-only; replace for production auth flows.
