import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function GET() {
    const state = crypto.randomUUID();

    const cookieStore = await cookies();

    cookieStore.set("oauth_state", state, {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        path: "/",
    });

    const queryParams = new URLSearchParams({
        client_id: process.env.GOOGLE_CLIENT_ID as string,
        redirect_uri: process.env.GOOGLE_REDIRECT_URI as string,
        response_type: "code",
        scope: process.env.GOOGLE_OAUTH_SCOPE as string,
        access_type: "offline",
        prompt: "consent",
        state,
    });

    return NextResponse.redirect(
        `https://accounts.google.com/o/oauth2/v2/auth?${queryParams.toString()}`
    );
}