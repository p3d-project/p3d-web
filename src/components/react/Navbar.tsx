import { useEffect, useState } from "react";
import logo from "../../assets/logo.svg?no-inline";
import { cn } from "../../lib/cn";
import { DISCORD_URL, NAV_LINKS } from "../../lib/values";

interface NavbarProps {
  currentPath: string;
}

function Icon({ icon, className }: { icon: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 50 50"
      fill="currentColor"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <use href={`#${icon}`} />
    </svg>
  );
}

export default function Navbar({ currentPath }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const isActive = (href: string) =>
    href === "/" ? currentPath === "/" : currentPath.startsWith(href);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 768px)");
    const handleChange = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    desktop.addEventListener("change", handleChange);
    return () => desktop.removeEventListener("change", handleChange);
  }, []);

  return (
    <header
      id="navbar"
      className="fixed inset-x-0 top-0 z-50 text-white"
      data-navbar=""
      data-nav-open={String(open)}
    >
      <div className="bg-primary relative z-10">
        <div className="p3d-container flex items-center justify-between gap-12">
          <a href="/" className="shrink-0" aria-label="P3D Project home">
            <img
              src={logo}
              width="1532"
              height="543"
              alt="P3D Project"
              className="h-12 w-auto py-2 xl:h-15"
            />
          </a>

          <nav className="hidden grow self-stretch md:block" aria-label="Main">
            <ul className="flex size-full items-stretch justify-stretch text-lg lg:text-xl xl:text-2xl">
              {NAV_LINKS.map((link) => (
                <li key={link.href} className="grow">
                  <a
                    href={link.href}
                    aria-current={isActive(link.href) ? "page" : undefined}
                    className={cn(
                      "hover:text-secondary box-content flex size-full items-center justify-center transition-colors",
                      isActive(link.href)
                        ? "shadow-secondary shadow-[inset_0_-7px_0_0]"
                        : "shadow-none",
                    )}
                  >
                    <span>{link.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <a
            href={DISCORD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-secondary hidden shrink-0 transition-colors md:block"
            aria-label="Join the P3D Project Discord"
          >
            <Icon icon="discord" className="size-11" />
          </a>

          <button
            type="button"
            className="group cursor-pointer p-1 md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            data-nav-toggle=""
            onClick={() => setOpen((value) => !value)}
          >
            <Icon
              icon="menu"
              className="text-secondary size-10"
            />
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        className="mobile-nav bg-primary absolute inset-x-0 top-full max-h-[calc(100dvh-3.75rem)] overflow-y-auto shadow-lg md:hidden"
        data-nav-panel=""
      >
        <nav aria-label="Mobile">
          <ul className="flex flex-col items-stretch px-5 py-4 text-2xl">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={cn(
                    "hover:text-secondary flex items-center justify-center py-2 transition-colors",
                    isActive(link.href)
                      ? "shadow-secondary shadow-[inset_7px_0_0_0]"
                      : "",
                  )}
                  onClick={() => setOpen(false)}
                >
                  {link.name}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href={DISCORD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-secondary flex items-center justify-center gap-3 py-2 text-xl"
                onClick={() => setOpen(false)}
              >
                <Icon icon="discord" className="size-8" />
                Join the Discord
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
