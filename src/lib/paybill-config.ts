import type { PaybillConfigRequest } from "@/lib/api-client";

export type PaybillConfiguration = PaybillConfigRequest & {
  uuid: string;
};

const readString = (value: FormDataEntryValue | null): string | undefined => {
  if (typeof value !== "string") {
    return undefined;
  }

  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : undefined;
};

const readNumber = (value: FormDataEntryValue | null): number | undefined => {
  const parsed = Number(readString(value));
  if (!Number.isFinite(parsed)) {
    return undefined;
  }

  return parsed;
};

export const buildPaybillPayload = (
  formData: FormData,
): PaybillConfigRequest => ({
  confirmation_url: readString(formData.get("confirmation_url")),
  consumer_key: readString(formData.get("consumer_key")),
  consumer_secret: readString(formData.get("consumer_secret")),
  organisation_name: readString(formData.get("organisation_name")),
  pass_key: readString(formData.get("pass_key")),
  paybill_no: readNumber(formData.get("paybill_no")),
  response_type: readString(formData.get("response_type")),
  stk_callback_url: readString(formData.get("stk_callback_url")),
  validation_url: readString(formData.get("validation_url")),
});

const fromUnknownRecord = (value: unknown): PaybillConfiguration | null => {
  if (!value || typeof value !== "object") {
    return null;
  }

  const record = value as Record<string, unknown>;
  const uuid = typeof record.uuid === "string" ? record.uuid : undefined;
  if (!uuid) {
    return null;
  }

  return {
    confirmation_url:
      typeof record.confirmation_url === "string"
        ? record.confirmation_url
        : undefined,
    consumer_key:
      typeof record.consumer_key === "string" ? record.consumer_key : undefined,
    consumer_secret:
      typeof record.consumer_secret === "string"
        ? record.consumer_secret
        : undefined,
    organisation_name:
      typeof record.organisation_name === "string"
        ? record.organisation_name
        : undefined,
    pass_key: typeof record.pass_key === "string" ? record.pass_key : undefined,
    paybill_no:
      typeof record.paybill_no === "number" ? record.paybill_no : undefined,
    response_type:
      typeof record.response_type === "string"
        ? record.response_type
        : undefined,
    stk_callback_url:
      typeof record.stk_callback_url === "string"
        ? record.stk_callback_url
        : undefined,
    uuid,
    validation_url:
      typeof record.validation_url === "string"
        ? record.validation_url
        : undefined,
  };
};

export const normalizePaybillConfigurations = (
  responseData: unknown,
): PaybillConfiguration[] => {
  if (!Array.isArray(responseData)) {
    return [];
  }

  return responseData
    .map((entry) => fromUnknownRecord(entry))
    .filter((entry): entry is PaybillConfiguration => Boolean(entry));
};

export const formatErrorMessage = (error: unknown): string => {
  if (typeof error === "string") {
    return error;
  }

  if (error && typeof error === "object") {
    const withMessage = error as { error?: unknown; message?: unknown };
    if (
      typeof withMessage.message === "string" &&
      withMessage.message.length > 0
    ) {
      return withMessage.message;
    }
    if (typeof withMessage.error === "string" && withMessage.error.length > 0) {
      return withMessage.error;
    }
  }

  return "Request failed";
};

export const maskSecret = (value?: string): string =>
  value ? `${value.slice(0, 3)}******${value.slice(-2)}` : "Not set";
