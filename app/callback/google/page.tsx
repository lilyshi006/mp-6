import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import ProfileDisplay from "@/components/Profile";
import exchangeGoogleCode from "@/providers/google/googleCode";
import getGoogleUser from "@/providers/google/googleUser";

export default async function GoogleProfile({
                                                searchParams,
                                            }: {
    searchParams: Promise<{
        code?: string;
        error?: string;
        state?: string;
    }>;
}) {
    const { code, error, state } = await searchParams;

    if (error || !code || !state) {
        redirect("/");
    }

    const cookieStore = await cookies();
    const savedState = cookieStore.get("oauth_state")?.value;

    if (!savedState || savedState !== state) {
        redirect("/");
    }

    let token: string;
    let user;

    try {
        token = await exchangeGoogleCode(code);
        user = await getGoogleUser(token);
    } catch (error) {
        console.error("Google login failed:", error);
        redirect("/");
    }

    if (!user) {
        redirect("/");
    }

    return <ProfileDisplay user={user} />;
}