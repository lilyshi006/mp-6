"use server";

export default async function googleCode(code: string): Promise<string> {
    const response = await fetch("https://oauth2.googleapis.com/token", {
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
            grant_type: "authorization_code",
            code,
            client_id: process.env.GOOGLE_CLIENT_ID as string,
            client_secret: process.env.GOOGLE_CLIENT_SECRET as string,
            redirect_uri: process.env.GOOGLE_REDIRECT_URI as string,
        }),
        cache: "no-store",
    });

    const data = await response.json();

    if (!response.ok || !data.access_token) {
        throw new Error("Google login failed");
    }

    return data.access_token;
}