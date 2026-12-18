import AuthGuard from "@/components/AuthGuard";
import Connections from "./Connections";

export const metadata = { title: "Connections | DevTinder" };

export default function ConnectionsPage() {
  return (
    <main className="flex flex-1 justify-center px-6 py-10">
      <AuthGuard>
        <Connections />
      </AuthGuard>
    </main>
  );
}
