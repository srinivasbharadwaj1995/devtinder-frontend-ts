import Link from "next/link";
import GuestGuard from "@/components/GuestGuard";
import SignupForm from "./SignupForm";

export const metadata = { title: "Sign up | DevTinder" };

export default function SignupPage() {
  return (
    <GuestGuard>
      <main className="flex flex-1 flex-col items-center justify-center gap-4 px-6">
        <SignupForm />
        <p className="text-sm text-zinc-600">
          Already have an account?{" "}
          <Link href="/login" className="font-medium text-pink-600">
            Log in
          </Link>
        </p>
      </main>
    </GuestGuard>
  );
}
