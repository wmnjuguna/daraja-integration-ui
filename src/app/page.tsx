import { getServerSession } from "next-auth";

import { AuthRequiredCard } from "@/components/paybill/auth-required-card";
import { ConfigurationsTableCard } from "@/components/paybill/configurations-table-card";
import { CreateConfigurationCard } from "@/components/paybill/create-configuration-card";
import { DashboardHeader } from "@/components/paybill/dashboard-header";
import { EditConfigurationCard } from "@/components/paybill/edit-configuration-card";
import { StatusAlerts } from "@/components/paybill/status-alerts";
import { allConfigurations } from "@/lib/api-client";
import { authOptions } from "@/lib/auth";
import { createDarajaClient } from "@/lib/daraja-client";
import {
  formatErrorMessage,
  normalizePaybillConfigurations,
  type PaybillConfiguration,
} from "@/lib/paybill-config";

type PageProps = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

const readStringParam = (
  params: Record<string, string | string[] | undefined>,
  key: string,
): string | undefined => {
  const value = params[key];
  if (Array.isArray(value)) {
    return value[0];
  }

  return value;
};

const readIntParam = (
  params: Record<string, string | string[] | undefined>,
  key: string,
  fallback: number,
) => {
  const value = Number(readStringParam(params, key));
  return Number.isFinite(value) && value >= 0 ? Math.trunc(value) : fallback;
};

export default async function Home({ searchParams }: PageProps) {
  const params = (await searchParams) ?? {};
  const page = readIntParam(params, "page", 0);
  const size = readIntParam(params, "size", 10);
  const edit = readStringParam(params, "edit");
  const status = readStringParam(params, "status");
  const error = readStringParam(params, "error");

  const session = await getServerSession(authOptions);
  if (!session?.accessToken) {
    return <AuthRequiredCard />;
  }

  let apiMessage: string | undefined;
  let loadError: string | undefined;
  let configurations: PaybillConfiguration[] = [];

  try {
    const client = createDarajaClient(session.accessToken);
    const response = await allConfigurations({
      client,
      query: { page, size },
      throwOnError: true,
    });
    apiMessage = response.data.message;
    configurations = normalizePaybillConfigurations(response.data.data);
  } catch (fetchError) {
    loadError = formatErrorMessage(fetchError);
  }

  const editingConfiguration =
    edit && configurations.length > 0
      ? configurations.find((configuration) => configuration.uuid === edit)
      : undefined;

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_10%_10%,oklch(0.93_0.06_70),transparent_40%),radial-gradient(circle_at_90%_0%,oklch(0.94_0.04_190),transparent_36%)] px-6 py-10 sm:px-10">
      <div className="mx-auto grid w-full max-w-7xl gap-6">
        <DashboardHeader />

        <StatusAlerts
          error={error}
          loadError={loadError}
          sessionError={session.error}
          status={status}
        />

        <div className="grid gap-6 lg:grid-cols-3">
          <ConfigurationsTableCard
            apiMessage={apiMessage}
            configurations={configurations}
            page={page}
            size={size}
          />

          <div className="grid content-start gap-6">
            <CreateConfigurationCard page={page} size={size} />
            <EditConfigurationCard
              editingConfiguration={editingConfiguration}
              page={page}
              size={size}
            />
          </div>
        </div>
      </div>
    </main>
  );
}
