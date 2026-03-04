import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { Globe, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-news-navy text-white shadow-nav">
      {/* Breaking news ticker */}
      <div className="bg-accent text-accent-foreground py-1 overflow-hidden">
        <div
          className="flex gap-0 whitespace-nowrap animate-marquee"
          style={{ width: "max-content" }}
        >
          {[
            "BREAKING: NATO foreign ministers convene emergency session on eastern flank security",
            "  ●  DEVELOPING: Gulf states announce joint infrastructure investment framework",
            "  ●  UPDATE: UN Security Council debate on reform resumes in New York",
            "  ●  ANALYSIS: African Union summit concludes with new conflict resolution protocol",
            "  ●  WATCH: Indo-Pacific defense ministers hold quadrilateral talks in Tokyo",
            // duplicate for seamless loop
            "  ●  BREAKING: NATO foreign ministers convene emergency session on eastern flank security",
            "  ●  DEVELOPING: Gulf states announce joint infrastructure investment framework",
            "  ●  UPDATE: UN Security Council debate on reform resumes in New York",
            "  ●  ANALYSIS: African Union summit concludes with new conflict resolution protocol",
            "  ●  WATCH: Indo-Pacific defense ministers hold quadrilateral talks in Tokyo",
          ].map((item) => (
            <span
              key={item}
              className="text-xs font-ui font-semibold tracking-wide px-4"
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Main nav */}
      <nav className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          search={{ tag: undefined }}
          data-ocid="nav.home_link"
          className="flex items-center gap-3 group"
          onClick={() => setMobileOpen(false)}
        >
          <div className="w-8 h-8 bg-accent rounded-none flex items-center justify-center flex-shrink-0">
            <Globe className="w-4 h-4 text-white" />
          </div>
          <span className="font-display text-xl font-bold tracking-tight leading-none">
            Geopolitical<span className="text-accent"> Pulse</span>
          </span>
        </Link>

        {/* Desktop nav links */}
        <div className="hidden md:flex items-center gap-8">
          {["Middle East", "Europe", "Asia", "Americas", "Africa"].map(
            (region) => (
              <Link
                key={region}
                to="/"
                search={{ tag: region }}
                className="font-ui text-sm font-medium text-white/80 hover:text-white transition-colors"
              >
                {region}
              </Link>
            ),
          )}
        </div>

        {/* Admin link + mobile toggle */}
        <div className="flex items-center gap-3">
          <Link to="/admin" data-ocid="nav.admin_link">
            <Button
              variant="outline"
              size="sm"
              className="hidden md:inline-flex border-white/20 text-white bg-transparent hover:bg-white/10 font-ui text-xs tracking-wider"
            >
              ADMIN
            </Button>
          </Link>
          <button
            type="button"
            className="md:hidden text-white p-1"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden overflow-hidden border-t border-white/10"
          >
            <div className="px-4 py-4 flex flex-col gap-4 bg-news-navy">
              {["Middle East", "Europe", "Asia", "Americas", "Africa"].map(
                (region) => (
                  <Link
                    key={region}
                    to="/"
                    search={{ tag: region }}
                    className="font-ui text-sm font-medium text-white/80 hover:text-white transition-colors"
                    onClick={() => setMobileOpen(false)}
                  >
                    {region}
                  </Link>
                ),
              )}
              <Link
                to="/admin"
                data-ocid="nav.admin_link"
                onClick={() => setMobileOpen(false)}
              >
                <Button
                  variant="outline"
                  size="sm"
                  className="border-white/20 text-white bg-transparent hover:bg-white/10 font-ui text-xs tracking-wider w-full"
                >
                  ADMIN PANEL
                </Button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
