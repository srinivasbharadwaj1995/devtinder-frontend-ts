"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAppSelector } from "@/lib/hooks";

export default function GuestGuard({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const user = useAppSelector((state) => state.user.user);

  useEffect(() => {
    if (user) {
      router.replace("/feed");
    }
  }, [user, router]);

  // Guests see the page right away, while we check who is logged in
  if (user) return null;

  return children;
}
