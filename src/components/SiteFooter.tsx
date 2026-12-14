import { wedding } from "@/lib/wedding";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-ink px-5 py-8 sm:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 text-[0.6875rem] tracking-[0.24em] text-muted uppercase sm:flex-row">
        <p>
          {wedding.brand} · {wedding.date.year}
        </p>
        <a href="#home" className="btn-ghost !min-h-0">
          Back to top <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  );
}
