"use client"; // Error pages must be Client Components

import { useEffect } from "react";

export default function Error({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
      <h1 className="text-2xl font-bold">Something went wrong</h1>
      <p className="text-zinc-600">Sorry about that. Please try again.</p>
      <button
        onClick={() => retry()}
        className="rounded-full bg-pink-600 px-5 py-2 font-medium text-white hover:bg-pink-700"
      >
        Try again
      </button>
    </main>
  );
}
