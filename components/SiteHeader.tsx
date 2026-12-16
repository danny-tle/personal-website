import Link from "next/link";
import Navbar from "@/components/Navbar";

export default function SiteHeader() {
  return (
    <header className="site-header">
      <Link href="/" className="brand">
        Danny Le
      </Link>
      <Navbar />
    </header>
  );
}
