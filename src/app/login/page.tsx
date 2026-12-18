import Link from "next/link";
import GuestGuard from "@/components/GuestGuard";
import LoginForm from "./LoginForm";

export const metadata = { title: "Log in | DevTinder" };

export default function LoginPage() {
  return (
    <GuestGuard>
      <main className="flex flex-1 flex-col items-center justify-center gap-4 px-6">
        <LoginForm />
        <p className="text-sm text-zinc-600">
          New here?{" "}
          <Link href="/signup" className="font-medium text-pink-600">
            Create an account
          </Link>
        </p>
      </main>
    </GuestGuard>
  );
}
