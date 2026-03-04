import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Article } from "../backend.d";
import { ArticleStatus } from "../backend.d";
import { useActor } from "./useActor";

// ── Helpers ──────────────────────────────────────────────────────────────────

export function formatDate(nanoseconds: bigint): string {
  const ms = Number(nanoseconds / BigInt(1_000_000));
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(ms));
}

export function formatDateShort(nanoseconds: bigint): string {
  const ms = Number(nanoseconds / BigInt(1_000_000));
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(new Date(ms));
}

export function nowNs(): bigint {
  return BigInt(Date.now()) * BigInt(1_000_000);
}

export { ArticleStatus };

// ── Queries ───────────────────────────────────────────────────────────────────

export function useListPublishedArticles() {
  const { actor, isFetching } = useActor();
  return useQuery<Article[]>({
    queryKey: ["articles", "published"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listPublishedArticles();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useListAllArticles() {
  const { actor, isFetching } = useActor();
  return useQuery<Article[]>({
    queryKey: ["articles", "all"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listAllArticles();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetArticle(id: bigint | null) {
  const { actor, isFetching } = useActor();
  return useQuery<Article | null>({
    queryKey: ["article", id?.toString()],
    queryFn: async () => {
      if (!actor || id === null) return null;
      return actor.getArticle(id);
    },
    enabled: !!actor && !isFetching && id !== null,
  });
}

export function useIsCallerAdmin() {
  const { actor, isFetching } = useActor();
  return useQuery<boolean>({
    queryKey: ["isAdmin"],
    queryFn: async () => {
      if (!actor) return false;
      try {
        return await actor.isCallerAdmin();
      } catch {
        // Backend traps if user is not registered yet - treat as not admin
        return false;
      }
    },
    enabled: !!actor && !isFetching,
  });
}

export function useInitializeAccessControl() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (secret: string) => {
      if (!actor) throw new Error("Not connected");
      // Call the backend to register the caller with the provided secret.
      // If this is the first authenticated caller and the secret matches
      // the CAFFEINE_ADMIN_TOKEN, they become admin.
      return (
        actor as unknown as {
          _initializeAccessControlWithSecret: (s: string) => Promise<void>;
        }
      )._initializeAccessControlWithSecret(secret);
    },
    onSuccess: () => {
      // Invalidate everything so isAdmin is re-checked
      void qc.invalidateQueries();
    },
  });
}

export function useFilterByTag(tag: string | null) {
  const { actor, isFetching } = useActor();
  return useQuery<Article[]>({
    queryKey: ["articles", "tag", tag],
    queryFn: async () => {
      if (!actor || !tag) return [];
      return actor.filterPublishedArticlesByTag(tag);
    },
    enabled: !!actor && !isFetching && !!tag,
  });
}

// ── Mutations ─────────────────────────────────────────────────────────────────

export function useCreateArticle() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (article: Article) => {
      if (!actor) throw new Error("Not connected");
      return actor.createArticle(article);
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ["articles"] });
    },
  });
}

export function useUpdateArticle() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      article,
    }: {
      id: bigint;
      article: Article;
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.updateArticle(id, article);
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ["articles"] });
    },
  });
}

export function useDeleteArticle() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Not connected");
      return actor.deleteArticle(id);
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ["articles"] });
    },
  });
}
