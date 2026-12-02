import Link from "next/link";

export default function SignInPage() {
    return (
        <div>
            <h3 className="text-3xl text-center p-2">Sign In</h3>
            <div className="flex flex-col">
                <Link
                    href="/signin/google"
                    className="text-xl hover:underline p-1"
                >
                    Sign In with Google
                </Link>
            </div>
        </div>
    );
}