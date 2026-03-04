import { Toaster } from "@/components/ui/sonner";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";
import { AdminDashboardPage } from "./pages/AdminDashboardPage";
import { AdminLoginPage } from "./pages/AdminLoginPage";
import { ArticleDetailPage } from "./pages/ArticleDetailPage";
import { ArticleEditorPage } from "./pages/ArticleEditorPage";
import { HomePage } from "./pages/HomePage";

// ── Root layout ───────────────────────────────────────────────────────────────
const rootRoute = createRootRoute({
  component: () => (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <div className="flex-1">
        <Outlet />
      </div>
      <SiteFooter />
      <Toaster position="bottom-right" richColors closeButton />
    </div>
  ),
});

// ── Public routes ─────────────────────────────────────────────────────────────
const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomePage,
  validateSearch: (search: Record<string, unknown>) => ({
    tag: typeof search.tag === "string" ? search.tag : undefined,
  }),
});

const articleRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/article/$id",
  component: ArticleDetailPage,
});

// ── Admin routes ──────────────────────────────────────────────────────────────
const adminLoginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin",
  component: AdminLoginPage,
});

const adminDashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/dashboard",
  component: AdminDashboardPage,
});

// Editor: new article (no id)
const adminEditorNewRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/editor",
  component: ArticleEditorPage,
});

// Editor: edit existing article
const adminEditorEditRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/editor/$id",
  component: ArticleEditorPage,
});

// ── Router ───────────────────────────────────────────────────────────────────
const routeTree = rootRoute.addChildren([
  homeRoute,
  articleRoute,
  adminLoginRoute,
  adminDashboardRoute,
  adminEditorNewRoute,
  adminEditorEditRoute,
]);

const router = createRouter({
  routeTree,
  defaultPreload: "intent",
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
