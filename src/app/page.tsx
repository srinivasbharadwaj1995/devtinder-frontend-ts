import Link from "next/link";
import GuestGuard from "@/components/GuestGuard";

export default function Home() {
  return (
    <GuestGuard>
      <main className="flex flex-1 flex-col items-center justify-center gap-6 px-6 text-center">
        <h1 className="text-4xl font-bold sm:text-5xl">
          Find developers to build with
        </h1>
        <p className="max-w-md text-lg text-zinc-600">
          Swipe through developer profiles, connect with the ones you like, and
          start building together.
        </p>
        <Link
          href="/signup"
          className="rounded-full bg-pink-600 px-6 py-3 font-medium text-white hover:bg-pink-700"
        >
          Get started
        </Link>
      </main>
    </GuestGuard>
  );
}
