import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { useSearch } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { motion } from "motion/react";
import { useMemo, useState } from "react";
import type { Article } from "../backend.d";
import { ArticleCard } from "../components/ArticleCard";
import { FeaturedArticle } from "../components/FeaturedArticle";
import { ALL_TAGS } from "../data/sampleArticles";
import { useListPublishedArticles } from "../hooks/useQueries";

const REGION_TABS = ["All", ...ALL_TAGS] as const;

export function HomePage() {
  const search = useSearch({ from: "/" });
  const initialTag = (search as { tag?: string }).tag ?? "All";
  const [activeTab, setActiveTab] = useState<string>(initialTag);
  const [query, setQuery] = useState("");

  const { data: backendArticles, isLoading } = useListPublishedArticles();

  // Use only real backend articles — no sample fallback
  const articles: Article[] = useMemo(() => {
    return backendArticles ?? [];
  }, [backendArticles]);

  // Sort newest first
  const sorted = useMemo(
    () => [...articles].sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1)),
    [articles],
  );

  const featured = sorted[0] ?? null;

  const filtered = useMemo(() => {
    let list = sorted.slice(1); // exclude featured
    if (activeTab !== "All") {
      list = list.filter((a) => a.tags.includes(activeTab));
    }
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.summary.toLowerCase().includes(q),
      );
    }
    return list;
  }, [sorted, activeTab, query]);

  return (
    <main>
      {/* Featured article hero */}
      {isLoading ? (
        <Skeleton className="w-full" style={{ height: 520 }} />
      ) : featured ? (
        <FeaturedArticle article={featured} />
      ) : null}

      {/* Divider with site tagline */}
      <div className="bg-white border-b border-border">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between gap-4">
          <p className="hidden md:block font-ui text-xs text-muted-foreground tracking-widest uppercase">
            Geopolitical Analysis · International Relations · Global Security
          </p>
          {/* Search */}
          <div className="relative w-full max-w-sm ml-auto">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
            <Input
              data-ocid="home.search_input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles..."
              className="pl-9 rounded-none font-ui text-sm h-9 border-border focus-visible:ring-accent"
            />
          </div>
        </div>
      </div>

      {/* Region filter tabs */}
      <div className="bg-white border-b border-border sticky top-16 z-40 shadow-xs">
        <div className="container mx-auto px-4">
          <div className="flex overflow-x-auto gap-0 no-scrollbar">
            {REGION_TABS.map((tab) => (
              <button
                type="button"
                key={tab}
                data-ocid="home.filter.tab"
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "font-ui text-xs font-semibold tracking-widest uppercase px-4 py-3.5 whitespace-nowrap border-b-2 transition-all duration-150",
                  activeTab === tab
                    ? "border-accent text-accent"
                    : "border-transparent text-muted-foreground hover:text-foreground hover:border-muted-foreground",
                )}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Article grid */}
      <div className="container mx-auto px-4 py-10">
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} data-ocid="home.article.loading_state">
                <Skeleton className="w-full h-48 rounded-none mb-3" />
                <Skeleton className="h-5 w-3/4 rounded-none mb-2" />
                <Skeleton className="h-4 w-full rounded-none mb-1" />
                <Skeleton className="h-4 w-5/6 rounded-none" />
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <motion.div
            data-ocid="home.article.empty_state"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20"
          >
            <div className="w-16 h-px bg-accent mx-auto mb-6" />
            <p className="font-display text-2xl font-bold text-foreground mb-2">
              No articles found
            </p>
            <p className="font-body text-base text-muted-foreground">
              {query
                ? `No results for "${query}". Try a different search.`
                : `No published articles in ${activeTab} yet.`}
            </p>
          </motion.div>
        ) : (
          <>
            {/* Section header */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-ui text-xs font-bold tracking-widest uppercase text-muted-foreground">
                {activeTab === "All"
                  ? "Latest Coverage"
                  : `${activeTab} Coverage`}
                {query && ` — "${query}"`}
              </h2>
              <span className="font-ui text-xs text-muted-foreground">
                {filtered.length}{" "}
                {filtered.length === 1 ? "article" : "articles"}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((article, i) => (
                <ArticleCard
                  key={article.id.toString()}
                  article={article}
                  index={i}
                  data-ocid={`home.article.item.${i + 1}`}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </main>
  );
}
