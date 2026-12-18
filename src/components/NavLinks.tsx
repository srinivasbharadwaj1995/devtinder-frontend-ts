"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { fetchRequests } from "@/lib/features/requestsSlice";
import { clearUser } from "@/lib/features/userSlice";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";

const links = [
  { href: "/feed", label: "Feed" },
  { href: "/requests", label: "Requests" },
  { href: "/connections", label: "Connections" },
];

export default function NavLinks() {
  const router = useRouter();
  const pathname = usePathname();
  const dispatch = useAppDispatch();
  const { user, status } = useAppSelector((state) => state.user);
  const requestCount = useAppSelector(
    (state) => state.requests.requests.length,
  );
  const userId = user?._id;

  // Load the request count for the badge whenever someone logs in
  useEffect(() => {
    if (userId) dispatch(fetchRequests());
  }, [userId, dispatch]);

  const handleLogout = async () => {
    try {
      await api.post("/auth/logout");
    } finally {
      dispatch(clearUser());
      router.push("/login");
    }
  };

  // Show nothing until we know, so the buttons don't flash
  if (status === "loading") return null;

  if (user) {
    return (
      <div className="flex flex-wrap items-center justify-end gap-x-4 gap-y-2 text-sm font-medium">
        {links.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            className={`flex items-center gap-1.5 hover:text-pink-600 ${
              pathname === href ? "text-pink-600" : "text-zinc-700"
            }`}
          >
            {label}
            {href === "/requests" && requestCount > 0 && (
              <span className="rounded-full bg-pink-600 px-1.5 text-xs text-white">
                {requestCount}
              </span>
            )}
          </Link>
        ))}
        <Link
          href="/profile"
          className={`hover:text-pink-600 ${
            pathname === "/profile" ? "text-pink-600" : "text-zinc-700"
          }`}
        >
          Hi, {user.firstName}
        </Link>
        <button
          onClick={handleLogout}
          className="rounded-full border border-zinc-300 px-4 py-2 text-zinc-700 hover:border-pink-600 hover:text-pink-600"
        >
          Log out
        </button>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-4 text-sm font-medium">
      <Link href="/login" className="text-zinc-700 hover:text-pink-600">
        Log in
      </Link>
      <Link
        href="/signup"
        className="rounded-full bg-pink-600 px-4 py-2 text-white hover:bg-pink-700"
      >
        Sign up
      </Link>
    </div>
  );
}
