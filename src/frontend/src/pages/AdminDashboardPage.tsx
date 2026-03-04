import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Link, useNavigate } from "@tanstack/react-router";
import { Globe, Loader2, LogOut, Pencil, Plus, Trash2 } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { useMemo } from "react";
import { toast } from "sonner";
import { ArticleStatus } from "../backend.d";
import type { Article } from "../backend.d";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import {
  formatDateShort,
  useDeleteArticle,
  useIsCallerAdmin,
  useListAllArticles,
} from "../hooks/useQueries";

export function AdminDashboardPage() {
  const navigate = useNavigate();
  const { clear, identity } = useInternetIdentity();
  const { data: isAdmin, isLoading: checkingAdmin } = useIsCallerAdmin();
  const { data: backendArticles, isLoading } = useListAllArticles();
  const deleteMutation = useDeleteArticle();

  const [deleteTarget, setDeleteTarget] = useState<bigint | null>(null);

  const articles: Article[] = useMemo(() => {
    return backendArticles ?? [];
  }, [backendArticles]);

  const sorted = useMemo(
    () => [...articles].sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1)),
    [articles],
  );

  // Redirect if not admin
  if (checkingAdmin) {
    return (
      <div
        className="flex items-center justify-center min-h-[calc(100vh-120px)]"
        data-ocid="admin.dashboard.loading_state"
      >
        <Loader2 className="w-8 h-8 animate-spin text-accent" />
      </div>
    );
  }

  if (!identity || isAdmin === false) {
    return (
      <div
        className="flex items-center justify-center min-h-[calc(100vh-120px)]"
        data-ocid="admin.dashboard.error_state"
      >
        <div className="text-center">
          <p className="font-display text-xl font-bold mb-3">Unauthorized</p>
          <Link to="/admin">
            <Button className="bg-accent hover:bg-accent/90 text-accent-foreground rounded-none font-ui tracking-wide">
              Return to Login
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const handleDelete = async () => {
    if (deleteTarget === null) return;
    try {
      await deleteMutation.mutateAsync(deleteTarget);
      toast.success("Article deleted successfully");
    } catch {
      toast.error("Failed to delete article");
    } finally {
      setDeleteTarget(null);
    }
  };

  return (
    <main className="container mx-auto px-4 py-8">
      {/* Dashboard header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8"
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-news-navy flex items-center justify-center">
            <Globe className="w-4 h-4 text-white" />
          </div>
          <div>
            <h1 className="font-display text-2xl font-bold text-foreground">
              Editorial Dashboard
            </h1>
            <p className="font-ui text-xs text-muted-foreground">
              Geopolitical Pulse · Content Management
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Link to="/admin/editor">
            <Button
              data-ocid="admin.new_article.button"
              className="bg-accent hover:bg-accent/90 text-accent-foreground font-ui font-semibold tracking-wide rounded-none"
            >
              <Plus className="mr-2 w-4 h-4" />
              New Article
            </Button>
          </Link>
          <Button
            variant="outline"
            onClick={() => {
              void clear();
              void navigate({ to: "/admin" });
            }}
            className="font-ui rounded-none border-border hover:border-destructive hover:text-destructive tracking-wide text-xs"
          >
            <LogOut className="mr-2 w-4 h-4" />
            Sign Out
          </Button>
        </div>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Total Articles", value: articles.length },
          {
            label: "Published",
            value: articles.filter((a) => a.status === ArticleStatus.published)
              .length,
          },
          {
            label: "Drafts",
            value: articles.filter((a) => a.status === ArticleStatus.draft)
              .length,
          },
          {
            label: "Authors",
            value: new Set(articles.map((a) => a.author)).size,
          },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="bg-card border border-border p-4"
          >
            <p className="font-ui text-xs text-muted-foreground tracking-widest uppercase mb-1">
              {stat.label}
            </p>
            <p className="font-display text-3xl font-bold text-foreground">
              {stat.value}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Articles table */}
      <div className="bg-card border border-border overflow-hidden">
        <div className="px-6 py-4 border-b border-border">
          <h2 className="font-ui text-sm font-bold tracking-widest uppercase text-muted-foreground">
            All Articles
          </h2>
        </div>

        {isLoading ? (
          <div
            className="p-6 space-y-4"
            data-ocid="admin.articles.loading_state"
          >
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex items-center gap-4">
                <Skeleton className="h-5 flex-1 rounded-none" />
                <Skeleton className="h-5 w-20 rounded-none" />
                <Skeleton className="h-5 w-24 rounded-none" />
                <Skeleton className="h-5 w-20 rounded-none" />
              </div>
            ))}
          </div>
        ) : sorted.length === 0 ? (
          <div
            className="p-12 text-center"
            data-ocid="admin.articles.empty_state"
          >
            <p className="font-display text-xl font-bold text-foreground mb-2">
              No articles yet
            </p>
            <p className="font-body text-base text-muted-foreground mb-6">
              Create your first article to get started.
            </p>
            <Link to="/admin/editor">
              <Button className="bg-accent hover:bg-accent/90 text-accent-foreground rounded-none font-ui tracking-wide">
                <Plus className="mr-2 w-4 h-4" />
                Create First Article
              </Button>
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50">
                  <TableHead className="font-ui text-xs tracking-widest uppercase text-muted-foreground w-[40%]">
                    Title
                  </TableHead>
                  <TableHead className="font-ui text-xs tracking-widest uppercase text-muted-foreground">
                    Status
                  </TableHead>
                  <TableHead className="font-ui text-xs tracking-widest uppercase text-muted-foreground hidden md:table-cell">
                    Tags
                  </TableHead>
                  <TableHead className="font-ui text-xs tracking-widest uppercase text-muted-foreground hidden lg:table-cell">
                    Author
                  </TableHead>
                  <TableHead className="font-ui text-xs tracking-widest uppercase text-muted-foreground hidden sm:table-cell">
                    Date
                  </TableHead>
                  <TableHead className="font-ui text-xs tracking-widest uppercase text-muted-foreground text-right">
                    Actions
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sorted.map((article, i) => (
                  <TableRow
                    key={article.id.toString()}
                    data-ocid={`admin.article.item.${i + 1}`}
                    className="hover:bg-muted/30 transition-colors"
                  >
                    <TableCell className="font-ui font-semibold text-sm text-foreground max-w-xs">
                      <span className="line-clamp-1">{article.title}</span>
                    </TableCell>
                    <TableCell>
                      <Badge
                        className={
                          article.status === ArticleStatus.published
                            ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 rounded-none text-xs font-ui font-bold tracking-wider border-0"
                            : "bg-muted text-muted-foreground rounded-none text-xs font-ui font-bold tracking-wider border-0"
                        }
                      >
                        {article.status === ArticleStatus.published
                          ? "PUBLISHED"
                          : "DRAFT"}
                      </Badge>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">
                      <div className="flex flex-wrap gap-1">
                        {article.tags.slice(0, 2).map((tag) => (
                          <Badge
                            key={tag}
                            className="bg-accent/10 text-accent rounded-none text-xs font-ui border-0 px-1.5 py-0"
                          >
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </TableCell>
                    <TableCell className="hidden lg:table-cell font-ui text-sm text-muted-foreground">
                      {article.author}
                    </TableCell>
                    <TableCell className="hidden sm:table-cell font-ui text-sm text-muted-foreground">
                      {formatDateShort(article.createdAt)}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Link
                          to="/admin/editor/$id"
                          params={{ id: article.id.toString() }}
                        >
                          <Button
                            data-ocid={`admin.article.edit_button.${i + 1}`}
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-muted-foreground hover:text-foreground rounded-none"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </Button>
                        </Link>
                        <Button
                          data-ocid={`admin.article.delete_button.${i + 1}`}
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-muted-foreground hover:text-destructive rounded-none"
                          onClick={() => setDeleteTarget(article.id)}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </div>

      {/* Delete confirmation dialog */}
      <AlertDialog
        open={deleteTarget !== null}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null);
        }}
      >
        <AlertDialogContent
          data-ocid="admin.delete.dialog"
          className="rounded-none"
        >
          <AlertDialogHeader>
            <AlertDialogTitle className="font-display text-xl">
              Delete Article?
            </AlertDialogTitle>
            <AlertDialogDescription className="font-body text-base">
              This action cannot be undone. The article will be permanently
              removed from the publication.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel
              data-ocid="admin.delete.cancel_button"
              className="rounded-none font-ui tracking-wide"
            >
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              data-ocid="admin.delete.confirm_button"
              onClick={() => void handleDelete()}
              disabled={deleteMutation.isPending}
              className="bg-destructive hover:bg-destructive/90 text-destructive-foreground rounded-none font-ui tracking-wide"
            >
              {deleteMutation.isPending ? (
                <>
                  <Loader2 className="mr-2 w-4 h-4 animate-spin" />
                  Deleting…
                </>
              ) : (
                "Delete Article"
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </main>
  );
}
