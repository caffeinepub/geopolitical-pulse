import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import type { Article } from "../backend.d";
import { formatDate } from "../hooks/useQueries";

interface FeaturedArticleProps {
  article: Article;
}

export function FeaturedArticle({ article }: FeaturedArticleProps) {
  return (
    <motion.section
      data-ocid="home.featured.card"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="relative w-full overflow-hidden"
      style={{ minHeight: "520px" }}
    >
      {/* Background image */}
      <div className="absolute inset-0">
        {article.coverImageUrl ? (
          <img
            src={article.coverImageUrl}
            alt={article.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div
            className="w-full h-full"
            style={{
              backgroundImage:
                "url(/assets/generated/hero-globe-network.dim_1600x900.jpg)",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
        )}
        {/* Dark gradient overlay for text legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div
        className="relative z-10 container mx-auto px-4 py-16 flex flex-col justify-end h-full"
        style={{ minHeight: "520px" }}
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="max-w-2xl"
        >
          {/* Labels */}
          <div className="flex items-center gap-3 mb-4">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-accent rounded-full animate-pulse-dot" />
              <span className="font-ui text-xs font-bold text-white/80 tracking-widest uppercase">
                Featured Analysis
              </span>
            </div>
            {article.tags.slice(0, 2).map((tag) => (
              <Badge
                key={tag}
                className="bg-accent text-accent-foreground text-xs font-ui font-bold tracking-widest rounded-none px-2.5 py-1 border-0"
              >
                {tag.toUpperCase()}
              </Badge>
            ))}
          </div>

          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-4">
            {article.title}
          </h2>

          <p className="font-body text-lg text-white/80 leading-relaxed mb-6 max-w-xl line-clamp-2">
            {article.summary}
          </p>

          <div className="flex items-center gap-6 mb-6">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-white/20 rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-bold font-ui">
                  {article.author.charAt(0)}
                </span>
              </div>
              <div>
                <p className="text-white font-ui font-semibold text-sm">
                  {article.author}
                </p>
                <p className="text-white/60 font-ui text-xs">
                  {formatDate(article.createdAt)}
                </p>
              </div>
            </div>
          </div>

          <Link to="/article/$id" params={{ id: article.id.toString() }}>
            <Button className="bg-accent hover:bg-accent/90 text-accent-foreground font-ui font-semibold tracking-wide rounded-none px-6 py-2 h-auto border-0 group">
              Read Full Analysis
              <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </motion.section>
  );
}
