import { Badge } from "@/components/ui/badge";
import { Link } from "@tanstack/react-router";
import { Clock } from "lucide-react";
import { motion } from "motion/react";
import type { Article } from "../backend.d";
import { formatDateShort } from "../hooks/useQueries";

interface ArticleCardProps {
  article: Article;
  index?: number;
  "data-ocid"?: string;
}

export function ArticleCard({
  article,
  index = 0,
  "data-ocid": ocid,
}: ArticleCardProps) {
  return (
    <motion.article
      data-ocid={ocid}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group"
    >
      <Link to="/article/$id" params={{ id: article.id.toString() }}>
        <div className="bg-card rounded-none overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 h-full flex flex-col">
          {/* Cover image */}
          {article.coverImageUrl && (
            <div className="relative overflow-hidden aspect-video">
              <img
                src={article.coverImageUrl}
                alt={article.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
              {/* Tags overlay */}
              <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                {article.tags.slice(0, 2).map((tag) => (
                  <Badge
                    key={tag}
                    className="bg-accent text-accent-foreground text-xs font-ui font-semibold tracking-wider rounded-none px-2 py-0.5 border-0"
                  >
                    {tag.toUpperCase()}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {/* Content */}
          <div className="flex-1 flex flex-col p-5">
            {!article.coverImageUrl && (
              <div className="flex flex-wrap gap-1.5 mb-3">
                {article.tags.slice(0, 2).map((tag) => (
                  <Badge
                    key={tag}
                    className="bg-accent text-accent-foreground text-xs font-ui font-semibold tracking-wider rounded-none px-2 py-0.5 border-0"
                  >
                    {tag.toUpperCase()}
                  </Badge>
                ))}
              </div>
            )}
            <h3 className="font-display text-lg font-bold text-card-foreground leading-tight mb-2 group-hover:text-accent transition-colors line-clamp-2">
              {article.title}
            </h3>
            <p className="font-body text-base text-muted-foreground leading-relaxed line-clamp-2 mb-4 flex-1">
              {article.summary}
            </p>
            <div className="flex items-center justify-between text-xs text-muted-foreground font-ui">
              <span className="font-semibold">{article.author}</span>
              <div className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                <span>{formatDateShort(article.createdAt)}</span>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
