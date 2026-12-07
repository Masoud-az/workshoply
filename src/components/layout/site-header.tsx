import Link from "next/link";
import { ThemeToggle } from "../theme/theme-toggle";

export function SiteHeader() {
  return (
    <header className="border-b bg-card">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-4">
        <Link href="/" className="font-bold text-primary">
          ورکشاپ‌لی
        </Link>
        <nav
          aria-label="ناوبری اصلی"
          className="flex items-center gap-4 text-sm"
        >
          <Link href="/" className="underline-offset-4 hover:underline">
            ورکشاپ‌ها
          </Link>
          <Link href="/about" className="underline-offset-4 hover:underline">
            درباره ما
          </Link>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
