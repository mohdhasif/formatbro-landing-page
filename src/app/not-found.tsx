import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/header";

export default function NotFound() {
  return (
    <main id="main" className="not-found shell">
      <div className="bg-mesh" aria-hidden="true" />
      <Logo />
      <h1>
        Alamak, page ni <span className="gradient-text">takde.</span>
      </h1>
      <p>Link mungkin salah atau page dah dipindah.</p>
      <Link className="button button-primary" href="/">
        <ArrowLeft size={18} /> Balik ke laman utama
      </Link>
    </main>
  );
}
