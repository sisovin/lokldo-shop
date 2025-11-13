import { ApiKeyStrategy, createClient } from "@wix/sdk";
import { collections, products, catalogImportsV3 as stores } from "@wix/stores";
import { orders } from "@wix/ecom";
import { cookies } from "next/headers";
import { members } from '@wix/members';

export const wixClientServer = async () => {
  let refreshToken;

  try {
    const cookieStore = await cookies();
    refreshToken = JSON.parse(cookieStore.get("refreshToken")?.value || "{}");
  } catch (e) {}

  const wixClient = createClient({
    modules: {
      products,
      collections,
      stores,
      orders,
      members,
    },
    auth: ApiKeyStrategy({
      apiKey: process.env.WIX_API_KEY!,
      accountId: process.env.NEXT_PUBLIC_WIX_CLIENT_ID!,
      siteId: "00fe7be1-7c49-4fa0-a730-671ac8b55b4f",
    }),
  });

  return wixClient;
};
