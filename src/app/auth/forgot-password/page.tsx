"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { ArrowLeft, Utensils } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useAuth } from "@/context/auth-context";

const resetSchema = z.object({
  email: z.string().email({ message: "Please enter a valid email address" }),
});

type ResetPasswordFormValues = z.infer<typeof resetSchema>;

export default function ForgotPasswordPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const router = useRouter();
  const { resetPassword } = useAuth();

  const form = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(resetSchema),
    defaultValues: {
      email: "",
    },
  });

  const onSubmit = async (data: ResetPasswordFormValues) => {
    setIsLoading(true);

    try {
      await resetPassword(data.email);
      setIsSubmitted(true);
      toast.success("Password reset link sent to your email");
    } catch (error) {
      console.error("Password reset error:", error);
      const message = error instanceof Error ? error.message : "An error occurred. Please try again.";
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-[var(--background)] p-4 sm:p-6 lg:p-8">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-[calc(50%-30rem)] top-0 h-[45rem] w-[80rem] -translate-x-1/2 rotate-[25deg] bg-[var(--accent-muted)] opacity-30 blur-3xl sm:left-[calc(50%-40rem)]"></div>
        <div className="absolute right-[calc(50%-30rem)] top-10 h-[40rem] w-[80rem] translate-x-1/2 rotate-[15deg] bg-[var(--surface-muted)] opacity-40 blur-3xl sm:right-[calc(50%-40rem)]"></div>
      </div>

      {/* Back to home link */}
      <Link 
        href="/" 
        className="group absolute left-8 top-8 flex items-center gap-2 text-[var(--foreground)] transition-colors hover:opacity-80"
      >
        <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
        <span>Back to home</span>
      </Link>

      <div className="w-full max-w-md flex flex-col items-center">
        <div className="mb-4 flex items-center text-3xl font-bold text-[var(--foreground)]">
          <div className="mr-2 flex items-center justify-center rounded-lg chef-icon-badge p-1">
            <Utensils size={28} />
          </div>
          <span>Meal-IT!!</span>
        </div>
        
        <div className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--surface)] p-8 text-[var(--foreground)] shadow-xl backdrop-blur-sm">
          {!isSubmitted ? (
            <>
              <div className="space-y-2 text-center">
                <h1 className="text-3xl font-bold tracking-tight">Reset your password</h1>
                <p className="text-[var(--muted-text)]">
                  Enter your email address and we'll send you a link to reset your password.
                </p>
              </div>

              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="mt-6 space-y-4">
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                          <Input type="email" placeholder="you@example.com" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button 
                    className="w-full bg-[var(--user-bubble-bg)] text-[var(--user-bubble-fg)] hover:opacity-90" 
                    type="submit" 
                    disabled={isLoading}
                  >
                    {isLoading ? "Sending..." : "Send reset link"}
                  </Button>
                </form>
              </Form>
            </>
          ) : (
            <div className="space-y-6 text-center">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tight">Check your email</h1>
                <p className="text-[var(--muted-text)]">
                  We've sent a password reset link to your email address.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
} 