import axios from "axios";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

import { API_BASE_URL } from "@/lib/config";
import {
  clearStaffAuthCookies,
  readStaffAccessTokenFromCookies,
  readStaffRefreshTokenFromCookies,
  staffAppFromRequest,
} from "@/lib/server/waiter-auth-cookies";

export async function POST(req: Request) {
  const app = staffAppFromRequest(req);
  try {
    const cookieStore = await cookies();
    const refreshToken = readStaffRefreshTokenFromCookies(cookieStore, app);
    const accessToken = readStaffAccessTokenFromCookies(cookieStore, app);
    if (refreshToken || accessToken) {
      await axios
        .post(
          `${API_BASE_URL}/waiter/auth/logout`,
          { refreshToken },
          {
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
              ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
            },
            validateStatus: () => true,
            timeout: 15_000,
          },
        )
        .catch(() => undefined);
    }
  } catch {
    /* best-effort */
  }

  const response = NextResponse.json({ success: true }, { status: 200 });
  clearStaffAuthCookies(response, app);
  return response;
}
