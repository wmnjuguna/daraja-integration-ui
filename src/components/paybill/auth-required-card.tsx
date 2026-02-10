import Link from "next/link";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function AuthRequiredCard() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_10%_10%,oklch(0.93_0.06_70),transparent_40%),radial-gradient(circle_at_90%_0%,oklch(0.94_0.04_190),transparent_36%)] px-6 py-12 sm:px-10">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-3xl">
              Daraja Configuration Console
            </CardTitle>
            <CardDescription>
              Sign in with Keycloak to manage merchant paybill configurations.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-3">
            <Button asChild>
              <Link href="/api/auth/signin/keycloak">
                Sign in with Keycloak
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
