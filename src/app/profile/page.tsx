import AuthGuard from "@/components/AuthGuard";
import ProfileContent from "./ProfileContent";

export const metadata = { title: "Profile | DevTinder" };

export default function ProfilePage() {
  return (
    <main className="flex flex-1 justify-center px-6 py-10">
      <AuthGuard>
        <ProfileContent />
      </AuthGuard>
    </main>
  );
}
