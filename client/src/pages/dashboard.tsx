import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useLocation, Link } from "wouter";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import {
  LogOut,
  Clock,
  Globe,
  Users,
  AppWindow,
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { AppsCircle } from "@/components/apps-circle";
import careflowLogo from "@assets/CF_Logo_schattiert_1770733929107.png";
import { t, getLang, setLang as persistLang, langLabels } from "@/lib/i18n";

function SessionTimer() {
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(interval);
  }, []);
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  return (
    <span className="font-mono text-xs" data-testid="text-session-timer">
      {String(h).padStart(2, "0")}:{String(m).padStart(2, "0")}:{String(s).padStart(2, "0")}
    </span>
  );
}

export default function DashboardPage() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [lang, setLangState] = useState(getLang);

  function setLang(code: string) {
    setLangState(code);
    persistLang(code);
  }

  const userQuery = useQuery<{ id: string; username: string; role: string; displayName: string | null }>({
    queryKey: ["/api/auth/me"],
  });

  const logoutMutation = useMutation({
    mutationFn: async () => {
      await apiRequest("POST", "/api/auth/logout");
    },
    onSuccess: () => {
      queryClient.clear();
      setLocation("/");
    },
  });

  useEffect(() => {
    if (userQuery.isError) {
      setLocation("/");
    }
  }, [userQuery.isError, setLocation]);

  if (userQuery.isLoading) {
    return (
      <div
        className="min-h-screen flex flex-col"
        style={{ background: "linear-gradient(135deg, #2e5cbf 0%, #3a7fd4 25%, #4fb8d7 50%, #6ed4c8 75%, #7adbc8 100%)" }}
      >
        <div className="p-4 flex items-center justify-between">
          <Skeleton className="h-8 w-48 bg-white/20" />
          <Skeleton className="h-9 w-24 bg-white/20" />
        </div>
        <div className="flex-1 flex items-center justify-center">
          <Skeleton className="w-[420px] h-[420px] rounded-full bg-white/10" />
        </div>
      </div>
    );
  }

  if (userQuery.isError) {
    return null;
  }

  const user = userQuery.data;
  const initials = user?.username
    ? user.username
        .split("@")[0]
        .split(".")
        .map((p) => p[0]?.toUpperCase())
        .join("")
        .slice(0, 2)
    : "CF";

  return (
    <div
      className="min-h-screen flex flex-col relative overflow-hidden"
      style={{ background: "linear-gradient(135deg, #2e5cbf 0%, #3a7fd4 25%, #4fb8d7 50%, #6ed4c8 75%, #7adbc8 100%)" }}
    >
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute w-[800px] h-[800px] rounded-full -top-[300px] -left-[200px] opacity-15"
          style={{ background: "radial-gradient(circle, rgba(255,255,255,0.3) 0%, transparent 70%)" }}
        />
        <div
          className="absolute w-[600px] h-[600px] rounded-full -bottom-[200px] -right-[150px] opacity-10"
          style={{ background: "radial-gradient(circle, rgba(255,255,255,0.25) 0%, transparent 70%)" }}
        />
        <div
          className="absolute w-[400px] h-[400px] rounded-full top-[30%] left-[70%] opacity-8"
          style={{ background: "radial-gradient(circle, rgba(255,255,255,0.15) 0%, transparent 70%)" }}
        />
      </div>

      <div
        className="absolute inset-0 pointer-events-none z-10 overflow-hidden"
        style={{ opacity: 0.03 }}
        aria-hidden="true"
      >
        <div className="w-full h-full" style={{
          backgroundImage: `repeating-linear-gradient(
            -45deg,
            transparent,
            transparent 120px,
            rgba(255,255,255,1) 120px,
            rgba(255,255,255,1) 121px
          )`,
        }}>
          {Array.from({ length: 40 }).map((_, i) => (
            <div
              key={i}
              className="whitespace-nowrap select-none"
              style={{
                transform: "rotate(-30deg)",
                fontSize: "14px",
                fontFamily: '"AA Stetica Medium", sans-serif',
                color: "white",
                lineHeight: "80px",
                letterSpacing: "8px",
              }}
            >
              {`${user?.username || ""} \u00B7 CareFlow Confidential \u00B7 `.repeat(8)}
            </div>
          ))}
        </div>
      </div>

      <header className="relative z-20 px-4 md:px-6 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            <img src={careflowLogo} alt="CareFlow" className="h-10 w-auto drop-shadow-lg" data-testid="img-dashboard-logo" />
          </div>

          <div className="flex items-center gap-3">
            {user?.role === "admin" && (
              <>
                <Link href="/admin/users">
                  <Button
                    variant="outline"
                    className="border-white/30 bg-white/15 text-white backdrop-blur-md"
                    data-testid="button-admin"
                  >
                    <Users className="w-4 h-4 mr-1" />
                    <span className="hidden sm:inline">Admin</span>
                  </Button>
                </Link>
                <Link href="/admin/apps">
                  <Button
                    variant="outline"
                    className="border-white/30 bg-white/15 text-white backdrop-blur-md"
                    data-testid="button-admin-apps"
                  >
                    <AppWindow className="w-4 h-4 mr-1" />
                    <span className="hidden sm:inline">Apps</span>
                  </Button>
                </Link>
              </>
            )}
            <Select value={lang} onValueChange={setLang}>
              <SelectTrigger
                className="w-auto gap-2 text-xs border-white/30 bg-white/15 text-white backdrop-blur-md"
                data-testid="select-language-dashboard"
              >
                <Globe className="w-3.5 h-3.5" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(langLabels).map(([code, label]) => (
                  <SelectItem key={code} value={code} data-testid={`option-lang-dashboard-${code}`}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <div className="flex items-center gap-2">
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold border-2 border-white/40"
                style={{ background: "rgba(255,255,255,0.2)", color: "white" }}
                data-testid="avatar-user"
              >
                {initials}
              </div>
              <div className="hidden sm:flex flex-col">
                <span className="text-sm font-medium text-white" data-testid="text-username">
                  {user?.displayName || user?.username?.split("@")[0]}
                </span>
                <span className="text-xs text-white/60" data-testid="text-user-email">
                  {user?.username}
                </span>
              </div>
            </div>
            <Button
              variant="outline"
              className="border-white/30 bg-white/15 text-white backdrop-blur-md"
              onClick={() => logoutMutation.mutate()}
              disabled={logoutMutation.isPending}
              data-testid="button-logout"
            >
              <LogOut className="w-4 h-4 mr-1" />
              <span className="hidden sm:inline">{t("signOut", lang)}</span>
            </Button>
          </div>
        </div>
      </header>

      <main className="relative z-10 flex flex-col items-center px-4">
        <div className="text-center mt-4 md:mt-6 mb-2">
          <h1
            className="text-2xl md:text-3xl font-bold text-white drop-shadow-md mb-2"
            style={{ fontFamily: '"AA Stetica Medium", sans-serif' }}
            data-testid="text-welcome"
          >
            {t("welcomeBack", lang)}, {user?.displayName || user?.username?.split("@")[0]}
          </h1>
          <p
            className="text-white/80 text-sm md:text-base max-w-md mx-auto"
            style={{ fontFamily: '"AA Stetica Medium", sans-serif' }}
          >
            {t("dashboardSubtitle", lang)}
          </p>
        </div>

        <div className="flex items-start justify-center pt-4 md:pt-6">
          <div className="hidden md:block">
            <AppsCircle size={560} />
          </div>
          <div className="block md:hidden">
            <AppsCircle size={370} />
          </div>
        </div>
      </main>

      <div
        className="fixed bottom-4 right-4 z-50 rounded-md p-3 text-white shadow-lg min-w-[200px] backdrop-blur-xl border border-white/20"
        style={{ background: "rgba(26, 35, 50, 0.85)" }}
        data-testid="activity-monitor"
      >
        <div className="flex items-center gap-2 mb-1">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="text-xs font-medium" style={{ fontFamily: '"AA Stetica Medium", sans-serif' }}>
            {t("sessionActive", lang)}
          </span>
        </div>
        <div className="text-[0.7rem] text-white/60 leading-relaxed">
          <p className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            <SessionTimer />
          </p>
          <p>{t("user", lang)}: {user?.username}</p>
        </div>
      </div>

      <footer className="relative z-20 text-center pt-8 pb-3">
        <p className="text-white/70 text-xs tracking-wide" data-testid="text-copyright">
          &copy;2026 CareFlow Systems GmbH &middot; V 1.0.0
        </p>
      </footer>
    </div>
  );
}
