import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

type StatusAlertsProps = {
  error?: string;
  loadError?: string;
  sessionError?: "RefreshAccessTokenError";
  status?: string;
};

export function StatusAlerts({
  error,
  loadError,
  sessionError,
  status,
}: StatusAlertsProps) {
  return (
    <>
      {sessionError === "RefreshAccessTokenError" && (
        <Alert variant="destructive">
          <AlertTitle>Session refresh failed</AlertTitle>
          <AlertDescription>
            Please sign out and sign in again to refresh your Keycloak session.
          </AlertDescription>
        </Alert>
      )}

      {error && (
        <Alert variant="destructive">
          <AlertTitle>Request failed</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {status && (
        <Alert>
          <AlertTitle>Operation complete</AlertTitle>
          <AlertDescription>{status}</AlertDescription>
        </Alert>
      )}

      {loadError && (
        <Alert variant="destructive">
          <AlertTitle>Unable to load configurations</AlertTitle>
          <AlertDescription>{loadError}</AlertDescription>
        </Alert>
      )}
    </>
  );
}
