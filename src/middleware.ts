import { OAuthStrategy, createClient } from "@wix/sdk";
import { NextRequest, NextResponse } from "next/server";

export const middleware = async (request: NextRequest) => {
  const cookies = request.cookies;
  const res = NextResponse.next();

  if (cookies.get("refreshToken")) {
    return res;
  }

  // Skip token generation in development to avoid OAuth API errors
  if (process.env.NODE_ENV === 'development') {
    return res;
  }

  try {
    const wixClient = createClient({
       auth: OAuthStrategy({ 
         clientId: process.env.NEXT_PUBLIC_WIX_CLIENT_ID!,
       }),
     });

     const tokens = await wixClient.auth.generateVisitorTokens();
     res.cookies.set("refreshToken", JSON.stringify(tokens.refreshToken), {
       maxAge: 60 * 60 * 24 * 30,
     });
  } catch (error) {
    console.error("Error generating visitor tokens:", error);
    // Continue without setting tokens, or handle as needed
  }

  return res;
};
