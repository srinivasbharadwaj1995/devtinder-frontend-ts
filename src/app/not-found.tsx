import Link from "next/link";

export const metadata = { title: "Page not found | DevTinder" };

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
      <p className="text-6xl font-bold text-pink-600">404</p>
      <h1 className="text-2xl font-bold">This page doesn&apos;t exist</h1>
      <Link href="/" className="font-medium text-pink-600">
        Go home
      </Link>
    </main>
  );
}
