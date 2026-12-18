import AuthGuard from "@/components/AuthGuard";
import Requests from "./Requests";

export const metadata = { title: "Requests | DevTinder" };

export default function RequestsPage() {
  return (
    <main className="flex flex-1 justify-center px-6 py-10">
      <AuthGuard>
        <Requests />
      </AuthGuard>
    </main>
  );
}
