import { type Client, createClient } from "@/lib/api-client/client";

const darajaBaseUrl =
  process.env.NEXT_PUBLIC_DARAJA_API_BASE_URL ?? "http://localhost:30005";

export const createDarajaClient = (accessToken?: string): Client =>
  createClient({
    auth: accessToken,
    baseUrl: darajaBaseUrl,
  });
