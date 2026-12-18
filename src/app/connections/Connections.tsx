"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import UserSummary from "@/components/UserSummary";
import { api, getErrorMessage } from "@/lib/api";
import type { User } from "@/lib/features/userSlice";

export default function Connections() {
  // Only this page uses the list, so plain state is enough (no Redux needed)
  const [connections, setConnections] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let ignore = false;

    api
      .get<{ data: User[] }>("/user/connections")
      .then((response) => {
        if (!ignore) setConnections(response.data.data);
      })
      .catch((error) => {
        if (!ignore) setError(getErrorMessage(error));
      })
      .finally(() => {
        if (!ignore) setIsLoading(false);
      });

    // If the page closes before the answer arrives, ignore the answer
    return () => {
      ignore = true;
    };
  }, [attempt]);

  const retry = () => {
    setError("");
    setIsLoading(true);
    setAttempt((count) => count + 1);
  };

  return (
    <div className="flex w-full max-w-2xl flex-col gap-4">
      <h1 className="text-2xl font-bold">Connections</h1>

      {isLoading && <p className="text-zinc-500">Loading connections...</p>}

      {error && (
        <div className="flex items-center gap-3">
          <p className="text-red-600">{error}</p>
          <button
            onClick={retry}
            className="rounded-full border border-zinc-300 px-4 py-2 text-sm"
          >
            Try again
          </button>
        </div>
      )}

      {!isLoading && !error && connections.length === 0 && (
        <div className="rounded-2xl bg-white p-8 text-center shadow-sm">
          <p className="font-medium">No connections yet</p>
          <p className="text-sm text-zinc-500">
            Swipe right on developers you like. When they accept, they&apos;ll
            appear here.
          </p>
          <Link
            href="/feed"
            className="mt-3 inline-block font-medium text-pink-600"
          >
            Go to your feed
          </Link>
        </div>
      )}

      <ul className="grid gap-3 sm:grid-cols-2">
        {connections.map((connection) => (
          <li
            key={connection._id}
            className="rounded-2xl bg-white p-5 shadow-sm"
          >
            <UserSummary user={connection} />
          </li>
        ))}
      </ul>
    </div>
  );
}
