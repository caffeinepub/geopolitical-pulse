import { Link } from "@tanstack/react-router";
import { Globe } from "lucide-react";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-news-navy text-white/70 mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-7 h-7 bg-accent flex items-center justify-center">
                <Globe className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="font-display text-lg font-bold text-white leading-none">
                Geopolitical<span className="text-accent"> Pulse</span>
              </span>
            </div>
            <p className="text-sm font-body leading-relaxed text-white/60">
              Authoritative analysis and reporting on global politics, security,
              and international relations.
            </p>
          </div>

          {/* Regions */}
          <div>
            <h4 className="font-ui text-xs font-bold tracking-widest text-white/40 uppercase mb-4">
              Regions
            </h4>
            <div className="flex flex-col gap-2">
              {["Middle East", "Europe", "Asia", "Americas", "Africa"].map(
                (r) => (
                  <Link
                    key={r}
                    to="/"
                    search={{ tag: r }}
                    className="font-ui text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {r}
                  </Link>
                ),
              )}
            </div>
          </div>

          {/* About */}
          <div>
            <h4 className="font-ui text-xs font-bold tracking-widest text-white/40 uppercase mb-4">
              Publication
            </h4>
            <div className="flex flex-col gap-2">
              <Link
                to="/"
                search={{ tag: undefined }}
                className="font-ui text-sm text-white/60 hover:text-white transition-colors"
              >
                Latest Coverage
              </Link>
              <Link
                to="/admin"
                className="font-ui text-sm text-white/60 hover:text-white transition-colors"
              >
                Editorial Team
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-xs font-ui text-white/40">
            © {year} Geopolitical Pulse. All rights reserved.
          </p>
          <p className="text-xs font-ui text-white/40">
            Built with ♥ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:text-white transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
