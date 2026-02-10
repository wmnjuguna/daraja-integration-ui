"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";

import { configurePaybill, updatePaybillConfiguration } from "@/lib/api-client";
import { authOptions } from "@/lib/auth";
import { createDarajaClient } from "@/lib/daraja-client";
import { buildPaybillPayload, formatErrorMessage } from "@/lib/paybill-config";

const readString = (value: FormDataEntryValue | null): string | undefined => {
  if (typeof value !== "string") {
    return undefined;
  }

  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : undefined;
};

const buildRedirectPath = ({
  error,
  page,
  size,
  status,
}: {
  error?: string;
  page?: string;
  size?: string;
  status?: string;
}) => {
  const params = new URLSearchParams();

  if (page) {
    params.set("page", page);
  }
  if (size) {
    params.set("size", size);
  }
  if (status) {
    params.set("status", status);
  }
  if (error) {
    params.set("error", error);
  }

  const query = params.toString();
  return query.length > 0 ? `/?${query}` : "/";
};

const getAccessToken = async (): Promise<string> => {
  const session = await getServerSession(authOptions);
  if (!session?.accessToken) {
    redirect("/api/auth/signin/keycloak");
  }

  return session.accessToken;
};

export const createPaybillConfigurationAction = async (formData: FormData) => {
  const page = readString(formData.get("page"));
  const size = readString(formData.get("size"));
  const client = createDarajaClient(await getAccessToken());

  try {
    const { data } = await configurePaybill({
      body: buildPaybillPayload(formData),
      client,
      throwOnError: true,
    });

    revalidatePath("/");
    redirect(
      buildRedirectPath({
        page,
        size,
        status: data.message ?? "Configuration created successfully",
      }),
    );
  } catch (error) {
    redirect(
      buildRedirectPath({
        error: formatErrorMessage(error),
        page,
        size,
      }),
    );
  }
};

export const updatePaybillConfigurationAction = async (formData: FormData) => {
  const page = readString(formData.get("page"));
  const size = readString(formData.get("size"));
  const uuid = readString(formData.get("uuid"));

  if (!uuid) {
    redirect(
      buildRedirectPath({
        error: "Missing configuration UUID",
        page,
        size,
      }),
    );
  }

  const client = createDarajaClient(await getAccessToken());

  try {
    const { data } = await updatePaybillConfiguration({
      body: buildPaybillPayload(formData),
      client,
      path: { uuid },
      throwOnError: true,
    });

    revalidatePath("/");
    redirect(
      buildRedirectPath({
        page,
        size,
        status: data.message ?? "Configuration updated successfully",
      }),
    );
  } catch (error) {
    redirect(
      buildRedirectPath({
        error: formatErrorMessage(error),
        page,
        size,
      }),
    );
  }
};
