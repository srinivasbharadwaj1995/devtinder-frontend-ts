import AuthGuard from "@/components/AuthGuard";
import Feed from "./Feed";

export const metadata = { title: "Feed | DevTinder" };

export default function FeedPage() {
  return (
    <main className="flex flex-1 items-center justify-center px-6 py-10">
      <AuthGuard>
        <Feed />
      </AuthGuard>
    </main>
  );
}
