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
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { Link, useNavigate, useParams } from "@tanstack/react-router";
import { ArrowLeft, Eye, Globe, Loader2, Save, Trash2 } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { useMemo } from "react";
import { toast } from "sonner";
import { ArticleStatus } from "../backend.d";
import { ALL_TAGS, SAMPLE_ARTICLES } from "../data/sampleArticles";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import {
  nowNs,
  useCreateArticle,
  useDeleteArticle,
  useGetArticle,
  useIsCallerAdmin,
  useUpdateArticle,
} from "../hooks/useQueries";

interface EditorForm {
  title: string;
  summary: string;
  body: string;
  author: string;
  coverImageUrl: string;
  tags: string[];
  status: ArticleStatus;
}

const DEFAULT_FORM: EditorForm = {
  title: "",
  summary: "",
  body: "",
  author: "",
  coverImageUrl: "",
  tags: [],
  status: ArticleStatus.draft,
};

export function ArticleEditorPage() {
  const params = useParams({ strict: false }) as { id?: string };
  const id = params.id;
  const isEditing = !!id;
  const navigate = useNavigate();

  const { identity } = useInternetIdentity();
  const { data: isAdmin, isLoading: checkingAdmin } = useIsCallerAdmin();
  const idBigInt = useMemo(() => {
    if (!id) return null;
    try {
      return BigInt(id);
    } catch {
      return null;
    }
  }, [id]);

  const { data: backendArticle, isLoading: loadingArticle } =
    useGetArticle(idBigInt);

  const createMutation = useCreateArticle();
  const updateMutation = useUpdateArticle();
  const deleteMutation = useDeleteArticle();

  const [form, setForm] = useState<EditorForm>(DEFAULT_FORM);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [errors, setErrors] = useState<
    Partial<Record<keyof EditorForm, string>>
  >({});

  // Populate form when editing
  useEffect(() => {
    let article = backendArticle;
    if (!article && idBigInt) {
      article = SAMPLE_ARTICLES.find((a) => a.id === idBigInt) ?? null;
    }
    if (article) {
      setForm({
        title: article.title,
        summary: article.summary,
        body: article.body,
        author: article.author,
        coverImageUrl: article.coverImageUrl,
        tags: article.tags,
        status: article.status,
      });
    }
  }, [backendArticle, idBigInt]);

  // Auth guard
  if (checkingAdmin) {
    return (
      <div
        className="flex items-center justify-center min-h-[calc(100vh-120px)]"
        data-ocid="editor.loading_state"
      >
        <Loader2 className="w-8 h-8 animate-spin text-accent" />
      </div>
    );
  }
  if (!identity || isAdmin === false) {
    return (
      <div
        className="flex items-center justify-center min-h-[calc(100vh-120px)]"
        data-ocid="editor.error_state"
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

  const validate = () => {
    const errs: Partial<Record<keyof EditorForm, string>> = {};
    if (!form.title.trim()) errs.title = "Title is required";
    if (!form.summary.trim()) errs.summary = "Summary is required";
    if (!form.body.trim()) errs.body = "Body is required";
    if (!form.author.trim()) errs.author = "Author is required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSave = async () => {
    if (!validate()) {
      toast.error("Please fill in all required fields");
      return;
    }

    const now = nowNs();
    const articlePayload = {
      id: idBigInt ?? BigInt(0),
      title: form.title,
      summary: form.summary,
      body: form.body,
      author: form.author,
      coverImageUrl: form.coverImageUrl,
      tags: form.tags,
      status: form.status,
      createdAt: now,
      updatedAt: now,
    };

    try {
      if (isEditing && idBigInt) {
        await updateMutation.mutateAsync({
          id: idBigInt,
          article: articlePayload,
        });
        toast.success("Article updated successfully");
      } else {
        await createMutation.mutateAsync(articlePayload);
        toast.success("Article created successfully");
      }
      void navigate({ to: "/admin/dashboard" });
    } catch {
      toast.error("Failed to save article");
    }
  };

  const handleDelete = async () => {
    if (!idBigInt) return;
    try {
      await deleteMutation.mutateAsync(idBigInt);
      toast.success("Article deleted");
      void navigate({ to: "/admin/dashboard" });
    } catch {
      toast.error("Failed to delete article");
    } finally {
      setDeleteOpen(false);
    }
  };

  const toggleTag = (tag: string) => {
    setForm((prev) => ({
      ...prev,
      tags: prev.tags.includes(tag)
        ? prev.tags.filter((t) => t !== tag)
        : [...prev.tags, tag],
    }));
  };

  const isPending = createMutation.isPending || updateMutation.isPending;

  if (loadingArticle && isEditing) {
    return (
      <main className="container mx-auto px-4 py-8 max-w-3xl">
        <Skeleton className="h-6 w-32 rounded-none mb-6" />
        <Skeleton className="h-10 w-full rounded-none mb-4" />
        <Skeleton className="h-20 w-full rounded-none mb-4" />
        <Skeleton className="h-64 w-full rounded-none" />
      </main>
    );
  }

  return (
    <main className="container mx-auto px-4 py-8 max-w-3xl">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between mb-8"
      >
        <div className="flex items-center gap-3">
          <Link to="/admin/dashboard">
            <Button
              variant="ghost"
              size="sm"
              className="font-ui rounded-none text-muted-foreground hover:text-foreground -ml-2"
            >
              <ArrowLeft className="mr-2 w-4 h-4" />
              Dashboard
            </Button>
          </Link>
          <div className="w-px h-5 bg-border" />
          <div className="flex items-center gap-2">
            <Globe className="w-4 h-4 text-muted-foreground" />
            <h1 className="font-display text-xl font-bold text-foreground">
              {isEditing ? "Edit Article" : "New Article"}
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {isEditing && idBigInt && (
            <Link
              to="/article/$id"
              params={{ id: idBigInt.toString() }}
              target="_blank"
            >
              <Button
                variant="ghost"
                size="sm"
                className="font-ui rounded-none text-muted-foreground hover:text-foreground text-xs tracking-wide"
              >
                <Eye className="mr-2 w-3.5 h-3.5" />
                Preview
              </Button>
            </Link>
          )}
          {isEditing && (
            <Button
              data-ocid="editor.delete_button"
              variant="ghost"
              size="sm"
              onClick={() => setDeleteOpen(true)}
              className="font-ui rounded-none text-muted-foreground hover:text-destructive text-xs tracking-wide"
            >
              <Trash2 className="mr-2 w-3.5 h-3.5" />
              Delete
            </Button>
          )}
        </div>
      </motion.div>

      {/* Form */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="space-y-6"
      >
        {/* Title */}
        <div className="space-y-1.5">
          <Label
            htmlFor="title"
            className="font-ui text-xs tracking-widest uppercase text-muted-foreground"
          >
            Title <span className="text-destructive">*</span>
          </Label>
          <Input
            id="title"
            data-ocid="editor.title_input"
            value={form.title}
            onChange={(e) => {
              setForm((p) => ({ ...p, title: e.target.value }));
              setErrors((p) => ({ ...p, title: "" }));
            }}
            placeholder="Enter article headline..."
            className={`rounded-none font-ui h-11 text-base ${errors.title ? "border-destructive focus-visible:ring-destructive" : "focus-visible:ring-accent"}`}
          />
          {errors.title && (
            <p
              data-ocid="editor.title.error_state"
              className="text-xs text-destructive font-ui"
            >
              {errors.title}
            </p>
          )}
        </div>

        {/* Summary */}
        <div className="space-y-1.5">
          <Label
            htmlFor="summary"
            className="font-ui text-xs tracking-widest uppercase text-muted-foreground"
          >
            Summary / Deck <span className="text-destructive">*</span>
          </Label>
          <Textarea
            id="summary"
            data-ocid="editor.summary_input"
            value={form.summary}
            onChange={(e) => {
              setForm((p) => ({ ...p, summary: e.target.value }));
              setErrors((p) => ({ ...p, summary: "" }));
            }}
            placeholder="A concise summary that appears below the headline..."
            rows={3}
            className={`rounded-none font-body text-base resize-none ${errors.summary ? "border-destructive focus-visible:ring-destructive" : "focus-visible:ring-accent"}`}
          />
          {errors.summary && (
            <p
              data-ocid="editor.summary.error_state"
              className="text-xs text-destructive font-ui"
            >
              {errors.summary}
            </p>
          )}
        </div>

        {/* Body */}
        <div className="space-y-1.5">
          <Label
            htmlFor="body"
            className="font-ui text-xs tracking-widest uppercase text-muted-foreground"
          >
            Body (Markdown supported){" "}
            <span className="text-destructive">*</span>
          </Label>
          <Textarea
            id="body"
            data-ocid="editor.body_input"
            value={form.body}
            onChange={(e) => {
              setForm((p) => ({ ...p, body: e.target.value }));
              setErrors((p) => ({ ...p, body: "" }));
            }}
            placeholder="Write your article content here... Supports ## headings, **bold**, *italic*, and - bullet lists"
            rows={16}
            className={`rounded-none font-body text-base leading-relaxed resize-y ${errors.body ? "border-destructive focus-visible:ring-destructive" : "focus-visible:ring-accent"}`}
          />
          {errors.body && (
            <p
              data-ocid="editor.body.error_state"
              className="text-xs text-destructive font-ui"
            >
              {errors.body}
            </p>
          )}
        </div>

        {/* Two column: Author + Cover URL */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label
              htmlFor="author"
              className="font-ui text-xs tracking-widest uppercase text-muted-foreground"
            >
              Author <span className="text-destructive">*</span>
            </Label>
            <Input
              id="author"
              data-ocid="editor.author_input"
              value={form.author}
              onChange={(e) => {
                setForm((p) => ({ ...p, author: e.target.value }));
                setErrors((p) => ({ ...p, author: "" }));
              }}
              placeholder="e.g. Alexandra Petrov"
              className={`rounded-none font-ui h-10 ${errors.author ? "border-destructive focus-visible:ring-destructive" : "focus-visible:ring-accent"}`}
            />
            {errors.author && (
              <p
                data-ocid="editor.author.error_state"
                className="text-xs text-destructive font-ui"
              >
                {errors.author}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label
              htmlFor="coverImageUrl"
              className="font-ui text-xs tracking-widest uppercase text-muted-foreground"
            >
              Cover Image URL
            </Label>
            <Input
              id="coverImageUrl"
              data-ocid="editor.cover_url_input"
              value={form.coverImageUrl}
              onChange={(e) =>
                setForm((p) => ({ ...p, coverImageUrl: e.target.value }))
              }
              placeholder="https://... or /assets/..."
              className="rounded-none font-ui h-10 focus-visible:ring-accent"
            />
          </div>
        </div>

        {/* Cover preview */}
        {form.coverImageUrl && (
          <div className="aspect-video max-h-40 overflow-hidden border border-border">
            <img
              src={form.coverImageUrl}
              alt="Cover preview"
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = "none";
              }}
            />
          </div>
        )}

        {/* Tags */}
        <div className="space-y-2">
          <Label className="font-ui text-xs tracking-widest uppercase text-muted-foreground">
            Region Tags
          </Label>
          <div className="flex flex-wrap gap-3">
            {ALL_TAGS.map((tag) => (
              <label
                key={tag}
                htmlFor={`tag-${tag}`}
                className="flex items-center gap-2 cursor-pointer group"
              >
                <Checkbox
                  id={`tag-${tag}`}
                  checked={form.tags.includes(tag)}
                  onCheckedChange={() => toggleTag(tag)}
                  className="rounded-none data-[state=checked]:bg-accent data-[state=checked]:border-accent"
                />
                <span className="font-ui text-sm text-foreground group-hover:text-accent transition-colors">
                  {tag}
                </span>
              </label>
            ))}
          </div>
          {form.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-2">
              {form.tags.map((tag) => (
                <Badge
                  key={tag}
                  className="bg-accent text-accent-foreground text-xs font-ui font-bold tracking-wider rounded-none border-0 px-2 py-0.5"
                >
                  {tag.toUpperCase()}
                </Badge>
              ))}
            </div>
          )}
        </div>

        {/* Status */}
        <div className="space-y-1.5">
          <Label className="font-ui text-xs tracking-widest uppercase text-muted-foreground">
            Publication Status
          </Label>
          <Select
            value={form.status}
            onValueChange={(v) =>
              setForm((p) => ({ ...p, status: v as ArticleStatus }))
            }
          >
            <SelectTrigger
              data-ocid="editor.status_select"
              className="rounded-none w-48 font-ui h-10 focus:ring-accent"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="rounded-none">
              <SelectItem value={ArticleStatus.draft} className="font-ui">
                Draft
              </SelectItem>
              <SelectItem value={ArticleStatus.published} className="font-ui">
                Published
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Save button */}
        <div className="flex items-center gap-4 pt-4 border-t border-border">
          <Button
            data-ocid="editor.save_button"
            onClick={() => void handleSave()}
            disabled={isPending}
            className="bg-accent hover:bg-accent/90 text-accent-foreground font-ui font-semibold tracking-widest uppercase rounded-none px-8 h-11"
          >
            {isPending ? (
              <>
                <Loader2 className="mr-2 w-4 h-4 animate-spin" />
                Saving…
              </>
            ) : (
              <>
                <Save className="mr-2 w-4 h-4" />
                {isEditing ? "Update Article" : "Create Article"}
              </>
            )}
          </Button>
          <Link to="/admin/dashboard">
            <Button
              variant="ghost"
              className="font-ui rounded-none text-muted-foreground hover:text-foreground tracking-wide"
            >
              Cancel
            </Button>
          </Link>
          {form.status === ArticleStatus.published && (
            <p className="text-xs font-ui text-muted-foreground ml-auto">
              Will be immediately visible to readers
            </p>
          )}
        </div>
      </motion.div>

      {/* Delete confirmation */}
      <AlertDialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <AlertDialogContent
          data-ocid="editor.delete.dialog"
          className="rounded-none"
        >
          <AlertDialogHeader>
            <AlertDialogTitle className="font-display text-xl">
              Delete this article?
            </AlertDialogTitle>
            <AlertDialogDescription className="font-body text-base">
              This action cannot be undone. The article will be permanently
              removed from the publication.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel
              data-ocid="editor.delete.cancel_button"
              className="rounded-none font-ui tracking-wide"
            >
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              data-ocid="editor.delete.confirm_button"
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
