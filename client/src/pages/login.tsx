import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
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
import careflowLogo from "@assets/CF_Logo_schattiert_1770731931411.png";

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
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      <div
        className="relative w-full flex flex-col items-center justify-center px-4 py-12 md:py-16"
        style={{
          background: "linear-gradient(135deg, #2e5cbf 0%, #3a8fd4 35%, #4fc4d7 65%, #7adbc8 100%)",
        }}
      >
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div
            className="absolute w-[700px] h-[700px] rounded-full -top-[250px] -left-[150px] opacity-20"
            style={{ background: "radial-gradient(circle, rgba(255,255,255,0.3) 0%, transparent 70%)" }}
          />
          <div
            className="absolute w-[500px] h-[500px] rounded-full -bottom-[100px] -right-[100px] opacity-15"
            style={{ background: "radial-gradient(circle, rgba(255,255,255,0.25) 0%, transparent 70%)" }}
          />
        </div>

        <div className="relative z-10 flex flex-col items-center text-center max-w-3xl mx-auto">
          <img
            src={careflowLogo}
            alt="CareFlow"
            className="h-16 md:h-24 w-auto mb-6 drop-shadow-lg"
            data-testid="img-hero-logo"
          />

          <div className="flex items-center gap-2 mb-3">
            <Select value={lang} onValueChange={setLang}>
              <SelectTrigger
                className="w-auto gap-2 border-white/30 bg-white/10 text-white text-xs backdrop-blur-sm"
                data-testid="select-language"
              >
                <Globe className="w-3 h-3" />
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

          <p
            className="text-white/90 text-base md:text-xl font-light tracking-wide"
            data-testid="text-tagline"
          >
            {taglines[lang]}
          </p>
        </div>
      </div>

      <div
        className="flex-1 flex items-start justify-center px-4 py-8 md:py-12"
        style={{ background: "linear-gradient(180deg, #e8f0fa 0%, #f0f4f8 100%)" }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 max-w-[1300px] w-full items-start">
          <Card className="p-8 md:p-10 border-0 shadow-xl bg-white/95 backdrop-blur-xl -mt-4 lg:-mt-16 relative z-20" data-testid="login-card">
            <div className="mb-6">
              <h2 className="font-serif text-xl font-bold mb-1" style={{ color: "#2e5cbf" }} data-testid="text-login-title">
                Platform Login
              </h2>
              <p className="text-muted-foreground text-sm">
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
                      <FormLabel className="text-sm font-medium">Email Address</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                          <Input
                            type="email"
                            placeholder="your.name@hospital.com"
                            className="pl-10"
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
                      <FormLabel className="text-sm font-medium">Password</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                          <Input
                            type="password"
                            placeholder="Enter your password"
                            className="pl-10"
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
                    <label htmlFor="remember" className="text-sm text-muted-foreground cursor-pointer">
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

            <div className="mt-6 p-4 rounded-md flex items-start gap-3"
                 style={{ background: "#e8f0fe", borderLeft: "3px solid #2e5cbf" }}>
              <Shield className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: "#2e5cbf" }} />
              <p className="text-xs leading-relaxed" style={{ color: "#4a5568" }} data-testid="text-security-note">
                All sessions are monitored and protected. Your activity is logged for security and compliance purposes.
              </p>
            </div>
          </Card>

          <div className="hidden lg:flex flex-col items-center justify-center pt-4">
            <div className="text-center mb-6">
              <h2 className="font-serif text-2xl font-bold mb-2" style={{ color: "#1a2332" }} data-testid="text-ecosystem-title">
                Complete Care Ecosystem
              </h2>
              <p className="text-muted-foreground text-sm" data-testid="text-ecosystem-subtitle">
                8 integrated applications working as one
              </p>
            </div>
            <AppsCircle size={440} />
          </div>
        </div>
      </div>
    </div>
  );
}
