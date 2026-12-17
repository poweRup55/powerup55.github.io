import Link from "next/link";
import { site } from "@/content/site";

export default function Footer() {
  return (
    <footer className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-6 text-[12px] tracking-tight text-white/70 md:px-6">
      <p>
        © {new Date().getFullYear()} {site.owner}
      </p>
      <nav aria-label="Legal" className="flex gap-5">
        <Link href="/accessibility" className="-m-2 p-2 underline-offset-4 hover:text-white hover:underline">
          Accessibility · <span lang="he">נגישות</span>
        </Link>
        <Link href="/privacy" className="-m-2 p-2 underline-offset-4 hover:text-white hover:underline">
          Privacy · <span lang="he">פרטיות</span>
        </Link>
      </nav>
    </footer>
  );
}
