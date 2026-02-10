import Link from "next/link";

import { Button } from "@/components/ui/button";

const stack = [
  "Next.js 16 (App Router)",
  "React 19",
  "Tailwind CSS 4",
  "next-auth",
  "shadcn/ui",
  "@hey-api/openapi-ts",
];

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-col justify-center gap-8 px-6 py-16 sm:px-10">
      <div className="space-y-3">
        <p className="text-sm font-medium text-muted-foreground">
          daraja-ui starter
        </p>
        <h1 className="text-4xl font-semibold tracking-tight">
          Project initialized and ready
        </h1>
        <p className="text-base text-muted-foreground">
          This workspace is configured with the latest Next + React stack,
          NextAuth, shadcn/ui, Tailwind v4, and Hey API tooling.
        </p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <Button asChild>
          <Link href="/api/auth/signin">Open NextAuth Sign-In</Link>
        </Button>
        <Button asChild variant="outline">
          <a
            href="https://heyapi.dev/openapi-ts/get-started"
            target="_blank"
            rel="noreferrer"
          >
            Hey API Docs
          </a>
        </Button>
      </div>

      <ul className="grid gap-2 text-sm text-muted-foreground">
        {stack.map((item) => (
          <li key={item} className="rounded-md border p-3">
            {item}
          </li>
        ))}
      </ul>
    </main>
  );
}
