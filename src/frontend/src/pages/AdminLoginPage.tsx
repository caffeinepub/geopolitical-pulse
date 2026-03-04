import { Button } from "@/components/ui/button";
import { useNavigate } from "@tanstack/react-router";
import { Globe, Loader2, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import {
  useInitializeAccessControl,
  useIsCallerAdmin,
} from "../hooks/useQueries";
import { getSecretParameter } from "../utils/urlParams";

export function AdminLoginPage() {
  const {
    login,
    clear,
    identity,
    isLoggingIn,
    isLoginError,
    loginError,
    isInitializing,
  } = useInternetIdentity();
  const navigate = useNavigate();

  const {
    data: isAdmin,
    isLoading: checkingAdmin,
    refetch: refetchAdmin,
  } = useIsCallerAdmin();
  const initAccess = useInitializeAccessControl();
  // Track if we just submitted and are waiting for re-check
  const [waitingForRecheck, setWaitingForRecheck] = useState(false);
  const recheckRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Redirect to dashboard when admin is confirmed
  useEffect(() => {
    if (isAdmin === true) {
      void navigate({ to: "/admin/dashboard" });
    }
  }, [isAdmin, navigate]);

  // After mutation succeeds, keep retrying isAdmin check until it returns true
  useEffect(() => {
    if (waitingForRecheck && !checkingAdmin) {
      if (isAdmin === true) {
        setWaitingForRecheck(false);
        return;
      }
      // Keep polling every 1.5s in case the query cache hasn't caught up
      recheckRef.current = setTimeout(() => {
        void refetchAdmin();
      }, 1500);
    }
    return () => {
      if (recheckRef.current) clearTimeout(recheckRef.current);
    };
  }, [waitingForRecheck, checkingAdmin, isAdmin, refetchAdmin]);

  const adminToken = getSecretParameter("caffeineAdminToken") ?? "";

  const handleTokenSubmit = () => {
    setWaitingForRecheck(false);
    initAccess.mutate(adminToken, {
      onSuccess: () => {
        setWaitingForRecheck(true);
        void refetchAdmin();
      },
    });
  };

  const isAuthenticated = !!identity;
  // Show denied only when we have a definitive false from the backend and not waiting
  const showDenied =
    isAuthenticated &&
    isAdmin === false &&
    !checkingAdmin &&
    !waitingForRecheck &&
    !initAccess.isPending &&
    !initAccess.isSuccess;
  // Show loading whenever authenticated but admin status not yet confirmed, or waiting after submit
  const showLoading =
    isAuthenticated &&
    (checkingAdmin ||
      isAdmin === undefined ||
      waitingForRecheck ||
      initAccess.isPending);
  // Show sign-in form only when not authenticated at all
  const showSignIn = !isAuthenticated;

  return (
    <main className="min-h-[calc(100vh-120px)] flex items-center justify-center bg-background px-4">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md"
      >
        {/* Panel */}
        <div className="bg-card border border-border p-8 shadow-card">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-12 h-12 bg-news-navy flex items-center justify-center mx-auto mb-4">
              <Globe className="w-6 h-6 text-white" />
            </div>
            <h1 className="font-display text-2xl font-bold text-foreground">
              Editorial Access
            </h1>
            <p className="font-body text-base text-muted-foreground mt-1">
              Geopolitical Pulse Admin Panel
            </p>
          </div>

          {/* States */}
          {showDenied ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              className="py-2"
            >
              {adminToken ? (
                <>
                  {/* Has token -- show activate button */}
                  <div className="text-center mb-6">
                    <div className="w-12 h-12 bg-news-navy flex items-center justify-center mx-auto mb-4">
                      <ShieldCheck className="w-6 h-6 text-white" />
                    </div>
                    <h2 className="font-display text-xl font-bold text-foreground">
                      Activate Admin Access
                    </h2>
                    <p className="font-body text-sm text-muted-foreground mt-1">
                      You are signed in. Click below to activate your editorial
                      privileges.
                    </p>
                  </div>

                  <div className="space-y-4">
                    {initAccess.isError && (
                      <div
                        data-ocid="admin.setup.error_state"
                        className="bg-destructive/10 border border-destructive/20 p-3 text-sm font-ui text-destructive"
                      >
                        Activation failed. Please try again.
                      </div>
                    )}

                    <Button
                      data-ocid="admin.setup.submit_button"
                      onClick={handleTokenSubmit}
                      disabled={initAccess.isPending}
                      className="w-full bg-news-navy hover:bg-news-navy/90 text-white font-ui font-semibold tracking-widest rounded-none h-11 uppercase text-xs"
                    >
                      {initAccess.isPending ? (
                        <>
                          <Loader2 className="mr-2 w-4 h-4 animate-spin" />
                          Activating…
                        </>
                      ) : (
                        "Activate Admin Access"
                      )}
                    </Button>
                  </div>
                </>
              ) : (
                <>
                  {/* No token -- guide user to access via Caffeine dashboard */}
                  <div className="text-center mb-6">
                    <div className="w-12 h-12 bg-destructive/10 flex items-center justify-center mx-auto mb-4">
                      <ShieldCheck className="w-6 h-6 text-destructive" />
                    </div>
                    <h2 className="font-display text-xl font-bold text-foreground">
                      Access Restricted
                    </h2>
                    <p className="font-body text-sm text-muted-foreground mt-2 leading-relaxed">
                      To activate admin access, open the admin panel using the
                      link from your Caffeine dashboard. This ensures your
                      identity is properly verified.
                    </p>
                  </div>
                  <div
                    data-ocid="admin.access_denied.error_state"
                    className="bg-muted/50 border border-border p-4 text-sm font-body text-muted-foreground leading-relaxed"
                  >
                    If you are the site owner, log into your Caffeine account
                    and open the preview link from there to gain editorial
                    access.
                  </div>
                </>
              )}

              <div className="mt-4 text-center">
                <button
                  type="button"
                  data-ocid="admin.setup.cancel_button"
                  onClick={() => void clear()}
                  className="font-ui text-xs text-muted-foreground hover:text-destructive underline underline-offset-4 transition-colors"
                >
                  Sign Out
                </button>
              </div>
            </motion.div>
          ) : showLoading ? (
            <div
              data-ocid="admin.checking.loading_state"
              className="text-center py-8"
            >
              <Loader2 className="w-8 h-8 text-accent animate-spin mx-auto mb-3" />
              <p className="font-ui text-sm text-muted-foreground">
                {waitingForRecheck
                  ? "Activating admin access…"
                  : "Verifying privileges…"}
              </p>
            </div>
          ) : isAdmin === true ? (
            <div
              data-ocid="admin.redirect.success_state"
              className="text-center py-8"
            >
              <ShieldCheck className="w-8 h-8 text-green-600 mx-auto mb-3" />
              <p className="font-ui text-sm text-muted-foreground">
                Redirecting to dashboard…
              </p>
            </div>
          ) : showSignIn ? (
            <>
              {/* Not logged in */}
              <div className="space-y-4">
                <p className="font-body text-base text-muted-foreground text-center leading-relaxed">
                  Sign in with your Internet Identity to access the editorial
                  dashboard.
                </p>

                {isLoginError && (
                  <div
                    data-ocid="admin.login.error_state"
                    className="bg-destructive/10 border border-destructive/20 p-3 text-sm font-ui text-destructive"
                  >
                    {loginError?.message ?? "Login failed. Please try again."}
                  </div>
                )}

                <Button
                  data-ocid="admin.login_button"
                  onClick={() => void login()}
                  disabled={isLoggingIn || isInitializing}
                  className="w-full bg-news-navy hover:bg-news-navy/90 text-white font-ui font-semibold tracking-widest rounded-none h-12 uppercase text-xs"
                >
                  {isLoggingIn || isInitializing ? (
                    <>
                      <Loader2 className="mr-2 w-4 h-4 animate-spin" />
                      Connecting…
                    </>
                  ) : (
                    <>
                      <Globe className="mr-2 w-4 h-4" />
                      Sign In with Internet Identity
                    </>
                  )}
                </Button>
              </div>

              <p className="mt-6 text-center font-ui text-xs text-muted-foreground">
                Access is restricted to authorized editorial staff only.
              </p>
            </>
          ) : (
            <div
              data-ocid="admin.checking.loading_state"
              className="text-center py-8"
            >
              <Loader2 className="w-8 h-8 text-accent animate-spin mx-auto mb-3" />
              <p className="font-ui text-sm text-muted-foreground">Loading…</p>
            </div>
          )}
        </div>
      </motion.div>
    </main>
  );
}
