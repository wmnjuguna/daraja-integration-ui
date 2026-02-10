export function DashboardHeader() {
  return (
    <header className="grid gap-2">
      <p className="text-muted-foreground text-sm font-medium uppercase tracking-[0.16em]">
        Sarafrika Daraja
      </p>
      <h1 className="text-4xl font-semibold tracking-tight">
        Paybill Configuration Workspace
      </h1>
      <p className="text-muted-foreground max-w-3xl text-sm">
        Powered by the generated Hey API SDK, with authenticated calls through
        Keycloak bearer tokens.
      </p>
    </header>
  );
}
