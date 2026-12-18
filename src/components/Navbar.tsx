import Link from "next/link";
import NavLinks from "./NavLinks";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between gap-4 border-b border-zinc-200 bg-white px-6 py-4">
      <Link href="/" className="text-xl font-bold text-pink-600">
        DevTinder
      </Link>
      <NavLinks />
    </nav>
  );
}
