import { useQuery, useMutation } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Building2,
  Radio,
  Search,
  ShieldAlert,
  Package,
  BarChart3,
  Settings2,
  Plug,
  LogOut,
  ExternalLink,
  FileText,
  Activity,
  Clock,
} from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { AppsCircle } from "@/components/apps-circle";
import { useState, useEffect } from "react";
import careflowLogo from "@assets/CF_Logo_schattiert_1770731931411.png";

const apps = [
  {
    id: "carebuild",
    name: "CareBuild",
    subtitle: "Digital Twin",
    description: "Build comprehensive digital twins of hospital environments",
    icon: Building2,
    color: "#FF6B35",
    gradient: "linear-gradient(135deg, #FF6B35, #FF8C61)",
  },
  {
    id: "careset",
    name: "CareSet",
    subtitle: "Infrastructure",
    description: "Plan and deploy sensoric infrastructure throughout facilities",
    icon: Radio,
    color: "#00C48C",
    gradient: "linear-gradient(135deg, #00C48C, #00E6A5)",
  },
  {
    id: "carevie",
    name: "CareVie",
    subtitle: "Asset Tracking",
    description: "Search, locate, and track medical devices and assets",
    icon: Search,
    color: "#8B5CF6",
    gradient: "linear-gradient(135deg, #8B5CF6, #A78BFA)",
  },
  {
    id: "carealert",
    name: "CareAlert",
    subtitle: "Geofencing",
    description: "Implement geofencing for patient safety and security",
    icon: ShieldAlert,
    color: "#F59E0B",
    gradient: "linear-gradient(135deg, #F59E0B, #FBBF24)",
  },
  {
    id: "carelog",
    name: "CareLog",
    subtitle: "Logistics",
    description: "Manage and optimize hospital logistics operations",
    icon: Package,
    color: "#3B82F6",
    gradient: "linear-gradient(135deg, #3B82F6, #60A5FA)",
  },
  {
    id: "carepath",
    name: "CarePath",
    subtitle: "Analytics",
    description: "Analyze workflows and provide consultancy insights",
    icon: BarChart3,
    color: "#EC4899",
    gradient: "linear-gradient(135deg, #EC4899, #F472B6)",
  },
  {
    id: "careorg",
    name: "CareOrg",
    subtitle: "Orchestration",
    description: "Orchestrate and optimize clinical workflows",
    icon: Settings2,
    color: "#10B981",
    gradient: "linear-gradient(135deg, #10B981, #34D399)",
  },
  {
    id: "careapi",
    name: "CareAPI",
    subtitle: "FHIR Access",
    description: "Access data backbone through FHIR-compliant APIs",
    icon: Plug,
    color: "#6366F1",
    gradient: "linear-gradient(135deg, #6366F1, #818CF8)",
  },
];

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

  const userQuery = useQuery<{ id: string; username: string }>({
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

  if (userQuery.isLoading) {
    return (
      <div className="min-h-screen" style={{ background: "linear-gradient(135deg, #f0f4f8 0%, #dce8f5 100%)" }}>
        <div className="p-6 flex items-center justify-between border-b bg-white/90 backdrop-blur-lg">
          <Skeleton className="h-8 w-48" />
          <Skeleton className="h-9 w-24" />
        </div>
        <div className="max-w-7xl mx-auto p-6 space-y-6">
          <Skeleton className="h-32 w-full rounded-xl" />
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <Skeleton key={i} className="h-52 rounded-xl" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (userQuery.isError) {
    setLocation("/");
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
    <div className="min-h-screen" style={{ background: "linear-gradient(135deg, #f0f4f8 0%, #dce8f5 100%)" }}>
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-xl border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-3 flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            <div className="h-9 rounded-md flex items-center justify-center"
                 style={{ background: "linear-gradient(135deg, #2e5cbf, #008ed3)" }}>
              <img src={careflowLogo} alt="CareFlow" className="h-7 w-auto px-2" />
            </div>
            <span className="font-serif text-xl font-bold hidden sm:inline" style={{ color: "#2e5cbf" }} data-testid="text-dashboard-brand">
              CareFlow Systems
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-semibold"
                style={{ background: "linear-gradient(135deg, #2e5cbf, #008ed3)" }}
                data-testid="avatar-user"
              >
                {initials}
              </div>
              <div className="hidden sm:flex flex-col">
                <span className="text-sm font-medium" data-testid="text-username">
                  {user?.username?.split("@")[0]}
                </span>
                <span className="text-xs text-muted-foreground" data-testid="text-user-email">
                  {user?.username}
                </span>
              </div>
            </div>
            <Button
              variant="outline"
              onClick={() => logoutMutation.mutate()}
              disabled={logoutMutation.isPending}
              data-testid="button-logout"
            >
              <LogOut className="w-4 h-4 mr-1" />
              <span className="hidden sm:inline">Sign Out</span>
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 md:px-6 py-6 space-y-6">
        <div
          className="rounded-xl p-6 md:p-8 text-white relative overflow-hidden"
          style={{ background: "linear-gradient(135deg, #2e5cbf 0%, #008ed3 100%)" }}
          data-testid="welcome-banner"
        >
          <div className="absolute inset-0 opacity-10">
            <div className="absolute w-64 h-64 rounded-full -top-20 -right-20" style={{ background: "rgba(255,255,255,0.2)" }} />
            <div className="absolute w-48 h-48 rounded-full -bottom-16 -left-16" style={{ background: "rgba(255,255,255,0.15)" }} />
          </div>
          <div className="relative z-10">
            <h1 className="font-serif text-2xl md:text-3xl font-bold mb-2" data-testid="text-welcome">
              Welcome back, {user?.username?.split("@")[0]}
            </h1>
            <p className="text-white/90 text-sm md:text-base">
              Access your complete healthcare intelligence suite. All 8 applications connected through the CareFlow data backbone.
            </p>
            <div className="flex items-center gap-4 mt-4 flex-wrap">
              <div className="flex items-center gap-2 text-sm text-white/80">
                <Clock className="w-4 h-4" />
                <span>Session: </span>
                <SessionTimer />
              </div>
              <div className="flex items-center gap-2 text-sm text-white/80">
                <Activity className="w-4 h-4" />
                <span>Session monitored</span>
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {apps.map((app) => {
            const Icon = app.icon;
            return (
              <Card
                key={app.id}
                className="group relative overflow-visible border-0 shadow-md hover:shadow-xl transition-all duration-300 bg-white"
                data-testid={`card-app-${app.id}`}
              >
                <div
                  className="absolute top-0 left-0 right-0 h-1 rounded-t-md opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ background: app.gradient }}
                />
                <div className="p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <div
                      className="w-11 h-11 rounded-md flex items-center justify-center text-white"
                      style={{ background: app.gradient }}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-serif text-base font-bold" style={{ color: "#1a2332" }}>
                        {app.name}
                      </h3>
                      <p className="text-xs text-muted-foreground">{app.subtitle}</p>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                    {app.description}
                  </p>
                  <div className="flex gap-2">
                    <Button
                      className="flex-1 text-white text-xs"
                      style={{ background: app.gradient }}
                      data-testid={`button-launch-${app.id}`}
                    >
                      <ExternalLink className="w-3 h-3 mr-1" />
                      Launch
                    </Button>
                    <Button
                      variant="outline"
                      className="text-xs"
                      style={{ borderColor: app.color, color: app.color }}
                      data-testid={`button-pdf-${app.id}`}
                    >
                      <FileText className="w-3 h-3 mr-1" />
                      PDF
                    </Button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        <div className="hidden xl:flex justify-center pt-4">
          <div className="text-center">
            <h2 className="font-serif text-xl font-bold mb-4" style={{ color: "#1a2332" }} data-testid="text-visualization-title">
              CareFlow Ecosystem
            </h2>
            <AppsCircle size={420} />
          </div>
        </div>
      </main>

      <div className="fixed bottom-4 right-4 z-50 bg-[#1a2332]/95 backdrop-blur-lg rounded-md p-3 text-white shadow-lg min-w-[220px]" data-testid="activity-monitor">
        <div className="flex items-center gap-2 mb-1">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="text-xs font-medium">Session Active</span>
        </div>
        <div className="text-[0.7rem] text-white/60 leading-relaxed">
          <p>User: {user?.username}</p>
          <p>Duration: <SessionTimer /></p>
          <p>All activities monitored</p>
        </div>
      </div>
    </div>
  );
}
