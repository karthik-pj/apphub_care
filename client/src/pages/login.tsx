import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Lock, Mail, Shield, Globe } from "lucide-react";
import { AppsCircle } from "@/components/apps-circle";

const loginSchema = z.object({
  username: z.string().min(1, "Email is required").email("Enter a valid email"),
  password: z.string().min(1, "Password is required"),
});

type LoginForm = z.infer<typeof loginSchema>;

const taglines: Record<string, string> = {
  de: "Monitoring von Ressourcen und Patientenfluss in Echtzeit",
  en: "Real-time monitoring of resources and patient flow",
  fr: "Suivi en temps r\u00e9el des ressources et du flux des patients",
  es: "Monitoreo en tiempo real de recursos y flujo de pacientes",
  it: "Monitoraggio in tempo reale delle risorse e del flusso dei pazienti",
};

const langLabels: Record<string, string> = {
  de: "Deutsch",
  en: "English",
  fr: "Fran\u00e7ais",
  es: "Espa\u00f1ol",
  it: "Italiano",
};

export default function LoginPage() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [rememberMe, setRememberMe] = useState(false);
  const [lang, setLang] = useState("de");

  const form = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  const loginMutation = useMutation({
    mutationFn: async (data: LoginForm) => {
      const res = await apiRequest("POST", "/api/auth/login", data);
      return res.json();
    },
    onSuccess: () => {
      setLocation("/dashboard");
    },
    onError: (error: Error) => {
      let description = "Invalid credentials. Please try again.";
      try {
        const jsonStr = error.message.replace(/^\d+:\s*/, "");
        const parsed = JSON.parse(jsonStr);
        if (parsed.message) description = parsed.message;
      } catch {}
      toast({
        title: "Authentication Failed",
        description,
        variant: "destructive",
      });
    },
  });

  function onSubmit(data: LoginForm) {
    loginMutation.mutate(data);
  }

  return (
    <div className="min-h-screen relative flex flex-col lg:flex-row">
      <img
        src="/images/careflow-hero-logo.png"
        alt="CareFlow background"
        className="absolute inset-0 w-full h-full"
        style={{ objectFit: "cover", objectPosition: "center top" }}
        aria-hidden="true"
      />
      <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(46,92,191,0.55) 0%, rgba(0,142,211,0.45) 40%, rgba(79,196,215,0.40) 70%, rgba(122,219,200,0.45) 100%)" }} />

      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 py-12 lg:py-0">
        <div className="flex flex-col items-center text-center max-w-lg">
          <img
            src="/images/careflow-hero-logo.png"
            alt="CareFlow"
            className="h-20 md:h-28 w-auto mb-8 drop-shadow-xl"
            style={{ objectFit: "contain" }}
            data-testid="img-hero-logo"
          />

          <p
            className="text-white text-lg md:text-2xl font-light tracking-wide drop-shadow-md mb-6 leading-relaxed"
            data-testid="text-tagline"
          >
            {taglines[lang]}
          </p>

          <div className="flex items-center gap-2">
            <Select value={lang} onValueChange={setLang}>
              <SelectTrigger
                className="w-auto gap-2 border-white/30 bg-white/15 text-white text-xs backdrop-blur-md"
                data-testid="select-language"
              >
                <Globe className="w-3.5 h-3.5" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(langLabels).map(([code, label]) => (
                  <SelectItem key={code} value={code} data-testid={`option-lang-${code}`}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="hidden lg:block mt-12">
            <AppsCircle size={380} />
          </div>
        </div>
      </div>

      <div className="relative z-10 w-full lg:w-[480px] lg:min-w-[480px] flex items-center justify-center p-6 lg:p-10">
        <div
          className="w-full max-w-md rounded-xl p-8 md:p-10 shadow-2xl border border-white/20"
          style={{ background: "rgba(255,255,255,0.92)", backdropFilter: "blur(24px)" }}
          data-testid="login-card"
        >
          <div className="mb-6">
            <h2 className="font-serif text-xl font-bold mb-1" style={{ color: "#2e5cbf" }} data-testid="text-login-title">
              Platform Login
            </h2>
            <p className="text-sm" style={{ color: "#6b7280" }}>
              Sign in to access your healthcare applications
            </p>
          </div>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
              <FormField
                control={form.control}
                name="username"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium" style={{ color: "#1a2332" }}>Email Address</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "#9ca3af" }} />
                        <Input
                          type="email"
                          placeholder="your.name@hospital.com"
                          className="pl-10 bg-white border-gray-200"
                          data-testid="input-email"
                          {...field}
                        />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium" style={{ color: "#1a2332" }}>Password</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "#9ca3af" }} />
                        <Input
                          type="password"
                          placeholder="Enter your password"
                          className="pl-10 bg-white border-gray-200"
                          data-testid="input-password"
                          {...field}
                        />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center gap-2">
                  <Checkbox
                    id="remember"
                    checked={rememberMe}
                    onCheckedChange={(v) => setRememberMe(!!v)}
                    data-testid="checkbox-remember"
                  />
                  <label htmlFor="remember" className="text-sm cursor-pointer" style={{ color: "#6b7280" }}>
                    Remember me
                  </label>
                </div>
                <button type="button" className="text-sm font-medium hover:underline" style={{ color: "#2e5cbf" }}
                        data-testid="link-forgot-password">
                  Forgot password?
                </button>
              </div>

              <Button
                type="submit"
                className="w-full text-white font-semibold"
                style={{ background: "linear-gradient(135deg, #2e5cbf 0%, #008ed3 100%)" }}
                disabled={loginMutation.isPending}
                data-testid="button-login"
              >
                {loginMutation.isPending ? "Authenticating..." : "Access Platform"}
              </Button>
            </form>
          </Form>

          <div className="mt-6 p-3 rounded-md flex items-start gap-3"
               style={{ background: "rgba(46,92,191,0.08)", borderLeft: "3px solid #2e5cbf" }}>
            <Shield className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: "#2e5cbf" }} />
            <p className="text-xs leading-relaxed" style={{ color: "#4a5568" }} data-testid="text-security-note">
              All sessions are monitored and protected. Your activity is logged for security and compliance purposes.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
