"use server";
import { GoogleUserProps, OAuthProvider, UserProps } from "@/types";

export default async function googleUser(
    accessToken: string
): Promise<UserProps | undefined> {
    const response = await fetch(
        "https://www.googleapis.com/oauth2/v1/userinfo?alt=json", {
            headers: {
                Authorization: `Bearer ${accessToken}`,
            },
        }
    );
    if (!response.ok) {
        return undefined;
    }
    const data = (await response.json()) as GoogleUserProps;
    return {
        name: data.name,
        username: data.email?.split("@")[0],
        picture: data.picture,
        email: data.email,
        provider: OAuthProvider.Google,
    };
}