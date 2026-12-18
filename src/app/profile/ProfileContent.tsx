"use client";

import { useAppSelector } from "@/lib/hooks";
import ProfileForm from "./ProfileForm";

export default function ProfileContent() {
  const user = useAppSelector((state) => state.user.user);
  if (!user) return null;

  return <ProfileForm key={user._id} user={user} />;
}
