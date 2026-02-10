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
import { useToast } from "@/hooks/use-toast";
import { Lock, Mail, Shield } from "lucide-react";
import { AppsCircle } from "@/components/apps-circle";
import careflowLogo from "@assets/CF_Logo_schattiert_1770731931411.png";

const loginSchema = z.object({
  username: z.string().min(1, "Email is required").email("Enter a valid email"),
  password: z.string().min(1, "Password is required"),
});

type LoginForm = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [rememberMe, setRememberMe] = useState(false);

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
    <div className="min-h-screen flex items-center justify-center p-4 md:p-8 relative overflow-hidden"
         style={{ background: "linear-gradient(135deg, #f0f4f8 0%, #dce8f5 50%, #e8eef5 100%)" }}>
      <div className="absolute w-[600px] h-[600px] rounded-full -top-[200px] -right-[200px] animate-float opacity-30"
           style={{ background: "radial-gradient(circle, rgba(0, 142, 211, 0.15) 0%, transparent 70%)" }} />
      <div className="absolute w-[500px] h-[500px] rounded-full -bottom-[150px] -left-[150px] animate-float-reverse opacity-30"
           style={{ background: "radial-gradient(circle, rgba(46, 92, 191, 0.12) 0%, transparent 70%)" }} />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 max-w-[1400px] w-full items-center">
        <Card className="p-8 md:p-10 border-0 shadow-xl bg-white/95 backdrop-blur-xl" data-testid="login-card">
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <div className="h-10 w-auto rounded-md flex items-center justify-center"
                   style={{ background: "linear-gradient(135deg, #2e5cbf, #008ed3)" }}>
                <img src={careflowLogo} alt="CareFlow" className="h-8 w-auto px-2" data-testid="img-logo" />
              </div>
              <h1 className="font-serif text-2xl font-bold" style={{ color: "#2e5cbf" }} data-testid="text-brand">
                CareFlow Systems
              </h1>
            </div>
            <p className="text-muted-foreground text-sm mt-1" data-testid="text-tagline">
              Healthcare Intelligence Platform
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

        <div className="hidden lg:flex flex-col items-center justify-center">
          <div className="text-center mb-8">
            <h2 className="font-serif text-3xl font-bold mb-2" style={{ color: "#1a2332" }} data-testid="text-ecosystem-title">
              Complete Care Ecosystem
            </h2>
            <p className="text-muted-foreground text-base" data-testid="text-ecosystem-subtitle">
              8 integrated applications working as one
            </p>
          </div>
          <AppsCircle />
        </div>
      </div>
    </div>
  );
}
