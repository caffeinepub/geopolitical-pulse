import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useParams } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, Calendar, User } from "lucide-react";
import { motion } from "motion/react";
import { useMemo } from "react";
import type { Article } from "../backend.d";
import { SAMPLE_ARTICLES } from "../data/sampleArticles";
import { formatDate, useGetArticle } from "../hooks/useQueries";

// Simple markdown renderer (handles headings, bold, italic, bullet lists, paragraphs)
function SimpleMarkdown({ content }: { content: string }) {
  const lines = content.split("\n");
  const elements: React.ReactNode[] = [];
  let i = 0;
  let listItems: string[] = [];

  const flushList = (key: string) => {
    if (listItems.length > 0) {
      elements.push(
        <ul key={key} className="list-disc list-inside my-4 space-y-1.5">
          {listItems.map((item) => (
            <li
              key={item}
              className="font-body text-lg text-foreground leading-relaxed"
            >
              {renderInline(item)}
            </li>
          ))}
        </ul>,
      );
      listItems = [];
    }
  };

  const renderInline = (text: string): React.ReactNode => {
    // Bold + italic
    const parts = text.split(/(\*\*\*[^*]+\*\*\*|\*\*[^*]+\*\*|\*[^*]+\*)/g);
    return parts.map((part) => {
      if (part.startsWith("***") && part.endsWith("***")) {
        return (
          <strong key={part}>
            <em>{part.slice(3, -3)}</em>
          </strong>
        );
      }
      if (part.startsWith("**") && part.endsWith("**")) {
        return <strong key={part}>{part.slice(2, -2)}</strong>;
      }
      if (part.startsWith("*") && part.endsWith("*")) {
        return <em key={part}>{part.slice(1, -1)}</em>;
      }
      return part;
    });
  };

  while (i < lines.length) {
    const line = lines[i];

    // H2
    if (line.startsWith("## ")) {
      flushList(`list-${i}`);
      elements.push(
        <h2
          key={i}
          className="font-display text-2xl md:text-3xl font-bold mt-10 mb-4 text-foreground"
        >
          {line.slice(3)}
        </h2>,
      );
    }
    // H3
    else if (line.startsWith("### ")) {
      flushList(`list-${i}`);
      elements.push(
        <h3
          key={i}
          className="font-display text-xl font-bold mt-8 mb-3 text-foreground"
        >
          {line.slice(4)}
        </h3>,
      );
    }
    // H1
    else if (line.startsWith("# ")) {
      flushList(`list-${i}`);
      elements.push(
        <h1
          key={i}
          className="font-display text-3xl font-bold mt-6 mb-4 text-foreground"
        >
          {line.slice(2)}
        </h1>,
      );
    }
    // List item
    else if (line.startsWith("- ") || line.startsWith("* ")) {
      listItems.push(line.slice(2));
    }
    // Empty line
    else if (line.trim() === "") {
      flushList(`list-${i}`);
    }
    // Normal paragraph
    else {
      flushList(`list-${i}`);
      elements.push(
        <p
          key={i}
          className="font-body text-lg text-foreground leading-relaxed mb-5"
        >
          {renderInline(line)}
        </p>,
      );
    }

    i++;
  }
  flushList("list-final");

  return <div data-ocid="article.editor">{elements}</div>;
}

export function ArticleDetailPage() {
  const { id } = useParams({ from: "/article/$id" });
  const idBigInt = useMemo(() => {
    try {
      return BigInt(id);
    } catch {
      return null;
    }
  }, [id]);

  const { data: backendArticle, isLoading } = useGetArticle(idBigInt);

  const article: Article | null = useMemo(() => {
    if (backendArticle !== undefined) return backendArticle;
    if (idBigInt !== null) {
      return SAMPLE_ARTICLES.find((a) => a.id === idBigInt) ?? null;
    }
    return null;
  }, [backendArticle, idBigInt]);

  if (isLoading) {
    return (
      <main className="container mx-auto px-4 py-10 max-w-3xl">
        <Skeleton className="h-6 w-24 rounded-none mb-8" />
        <Skeleton className="w-full h-72 rounded-none mb-8" />
        <Skeleton className="h-8 w-3/4 rounded-none mb-3" />
        <Skeleton className="h-5 w-full rounded-none mb-2" />
        <Skeleton className="h-5 w-5/6 rounded-none mb-8" />
        <div className="space-y-3">
          {[1, 2, 3, 4, 5].map((i) => (
            <Skeleton key={i} className="h-4 w-full rounded-none" />
          ))}
        </div>
      </main>
    );
  }

  if (!article) {
    return (
      <main
        className="container mx-auto px-4 py-20 text-center"
        data-ocid="article.error_state"
      >
        <div className="w-12 h-px bg-accent mx-auto mb-6" />
        <h1 className="font-display text-3xl font-bold mb-3">
          Article Not Found
        </h1>
        <p className="font-body text-lg text-muted-foreground mb-8">
          The article you're looking for doesn't exist or has been removed.
        </p>
        <Link to="/" search={{ tag: undefined }}>
          <Button
            variant="outline"
            className="font-ui tracking-wide rounded-none border-border hover:border-accent hover:text-accent"
          >
            <ArrowLeft className="mr-2 w-4 h-4" />
            Back to All Articles
          </Button>
        </Link>
      </main>
    );
  }

  return (
    <main>
      {/* Article cover */}
      {article.coverImageUrl && (
        <div className="w-full aspect-video max-h-[480px] overflow-hidden relative">
          <img
            src={article.coverImageUrl}
            alt={article.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
        </div>
      )}

      <div className="container mx-auto px-4 py-8 max-w-3xl">
        {/* Back button */}
        <Link to="/" search={{ tag: undefined }}>
          <Button
            data-ocid="article.back_button"
            variant="ghost"
            className="mb-8 -ml-2 font-ui text-sm text-muted-foreground hover:text-foreground rounded-none"
          >
            <ArrowLeft className="mr-2 w-4 h-4" />
            All Articles
          </Button>
        </Link>

        <motion.article
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-5">
            {article.tags.map((tag) => (
              <Badge
                key={tag}
                className="bg-accent text-accent-foreground text-xs font-ui font-bold tracking-widest rounded-none px-2.5 py-1 border-0"
              >
                {tag.toUpperCase()}
              </Badge>
            ))}
          </div>

          {/* Title */}
          <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-5">
            {article.title}
          </h1>

          {/* Summary */}
          <p className="font-body text-xl text-muted-foreground leading-relaxed mb-6 border-l-4 border-accent pl-5">
            {article.summary}
          </p>

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mb-8 pb-8 border-b border-border">
            <div className="flex items-center gap-2 text-sm font-ui text-muted-foreground">
              <User className="w-4 h-4" />
              <span className="font-semibold text-foreground">
                {article.author}
              </span>
            </div>
            <div className="flex items-center gap-2 text-sm font-ui text-muted-foreground">
              <Calendar className="w-4 h-4" />
              <span>{formatDate(article.createdAt)}</span>
            </div>
          </div>

          {/* Body */}
          <div className="prose-none">
            <SimpleMarkdown content={article.body} />
          </div>
        </motion.article>

        {/* Bottom back button */}
        <div className="mt-12 pt-8 border-t border-border">
          <Link to="/" search={{ tag: undefined }}>
            <Button
              data-ocid="article.back_button"
              className="bg-accent hover:bg-accent/90 text-accent-foreground font-ui tracking-wide rounded-none"
            >
              <ArrowLeft className="mr-2 w-4 h-4" />
              Back to Home
            </Button>
          </Link>
        </div>
      </div>
    </main>
  );
}
