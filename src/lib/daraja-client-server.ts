import "server-only";

import { getServerSession } from "next-auth";

import { authOptions } from "@/lib/auth";
import { createDarajaClient } from "@/lib/daraja-client";

export const createServerDarajaClient = async () => {
  const session = await getServerSession(authOptions);
  return createDarajaClient(session?.accessToken);
};
