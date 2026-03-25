"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { scrollToSection } from "@/lib/scroll-to-section";

export function LandingFooter() {
  const pathname = usePathname();
  const isLandingPage = pathname === "/landing-page";

  return (
    <footer className="border-t border-border/80 bg-muted/25 px-4 py-8 sm:py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row sm:items-start">
        <div className="text-center sm:text-left">
          <p className="text-lg font-semibold tracking-tight">
            Follow<span className="text-primary">Scope</span>
          </p>
          <p className="mt-2 max-w-xs text-sm text-muted-foreground">
            Instagram follower insights from your official export — processed
            locally in your browser.
          </p>
        </div>

        <nav
          className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm"
          aria-label="Footer"
        >
          {/* Landing page link - show on all pages except landing */}
          {!isLandingPage && (
            <Link
              href="/landing-page"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              Landing
            </Link>
          )}

          {/* App link - hide only on app home page */}
          {pathname !== "/" && (
            <Link
              href="/"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              App
            </Link>
          )}

          {/* Export guide link - hide only on how-to-use page */}
          {pathname !== "/how-to-use" && (
            <Link
              href="/how-to-use"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              Export guide
            </Link>
          )}

          {/* Features and FAQ - only on landing page */}
          {isLandingPage && (
            <>
              <button
                type="button"
                className="text-muted-foreground transition-colors hover:text-foreground"
                onClick={() => scrollToSection("features")}
              >
                Features
              </button>
              <button
                type="button"
                className="text-muted-foreground transition-colors hover:text-foreground"
                onClick={() => scrollToSection("faq")}
              >
                FAQ
              </button>
            </>
          )}
        </nav>
      </div>

      <div className="mx-auto mt-10 max-w-6xl border-t border-border/60 pt-8 text-center text-xs text-muted-foreground sm:text-left">
        © {new Date().getFullYear()} FollowScope. All rights reserved.
      </div>
    </footer>
  );
}
