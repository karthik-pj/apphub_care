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
import { t, getLang, setLang as persistLang, langLabels } from "@/lib/i18n";

const loginSchema = z.object({
  username: z.string().min(1, "Email is required").email("Enter a valid email"),
  password: z.string().min(1, "Password is required"),
});

type LoginForm = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [rememberMe, setRememberMe] = useState(false);
  const [lang, setLangState] = useState(getLang);

  function setLang(code: string) {
    setLangState(code);
    persistLang(code);
  }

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
      let description = t("invalidCredentials", lang);
      try {
        const jsonStr = error.message.replace(/^\d+:\s*/, "");
        const parsed = JSON.parse(jsonStr);
        if (parsed.message) description = parsed.message;
      } catch {}
      toast({
        title: t("authFailed", lang),
        description,
        variant: "destructive",
      });
    },
  });

  function onSubmit(data: LoginForm) {
    loginMutation.mutate(data);
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      <img
        src="/images/careflow-hero-logo.png"
        alt="CareFlow"
        className="absolute inset-0 w-full h-full"
        style={{ objectFit: "cover", objectPosition: "center center" }}
        data-testid="img-hero-logo"
      />

      <div className="absolute inset-0" style={{ background: "linear-gradient(to right, rgba(46,92,191,0.15) 0%, rgba(0,142,211,0.10) 50%, rgba(0,0,0,0.25) 100%)" }} />

      <div className="relative z-10 min-h-screen flex flex-col">
        <div className="flex items-center justify-between px-6 py-4">
          <div />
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

        <div className="flex-1 flex flex-col lg:flex-row items-center justify-center px-6 py-8 gap-8 lg:gap-16">
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left max-w-md">
            <p
              className="text-white text-xl md:text-2xl lg:text-3xl font-light tracking-wide drop-shadow-lg leading-relaxed"
              data-testid="text-tagline"
            >
              {t("tagline", lang)}
            </p>
          </div>

          <div
            className="w-full max-w-sm rounded-xl p-8 shadow-2xl border border-white/20"
            style={{ background: "rgba(255,255,255,0.93)", backdropFilter: "blur(24px)" }}
            data-testid="login-card"
          >
            <div className="mb-6">
              <h2 className="font-serif text-xl font-bold mb-1" style={{ color: "#2e5cbf" }} data-testid="text-login-title">
                {t("platformLogin", lang)}
              </h2>
              <p className="text-sm" style={{ color: "#6b7280" }}>
                {t("signInSubtitle", lang)}
              </p>
            </div>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                <FormField
                  control={form.control}
                  name="username"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium" style={{ color: "#1a2332" }}>{t("emailAddress", lang)}</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "#9ca3af" }} />
                          <Input
                            type="email"
                            placeholder={t("emailPlaceholder", lang)}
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
                      <FormLabel className="text-sm font-medium" style={{ color: "#1a2332" }}>{t("password", lang)}</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "#9ca3af" }} />
                          <Input
                            type="password"
                            placeholder={t("passwordPlaceholder", lang)}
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
                      {t("rememberMe", lang)}
                    </label>
                  </div>
                  <button type="button" className="text-sm font-medium hover:underline" style={{ color: "#2e5cbf" }}
                          data-testid="link-forgot-password">
                    {t("forgotPassword", lang)}
                  </button>
                </div>

                <Button
                  type="submit"
                  className="w-full text-white font-semibold"
                  style={{ background: "linear-gradient(135deg, #2e5cbf 0%, #008ed3 100%)" }}
                  disabled={loginMutation.isPending}
                  data-testid="button-login"
                >
                  {loginMutation.isPending ? t("authenticating", lang) : t("accessPlatform", lang)}
                </Button>
              </form>
            </Form>

            <div className="mt-6 p-3 rounded-md flex items-start gap-3"
                 style={{ background: "rgba(46,92,191,0.08)" }}>
              <Shield className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: "#2e5cbf" }} />
              <p className="text-xs leading-relaxed" style={{ color: "#4a5568" }} data-testid="text-security-note">
                {t("securityNote", lang)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
