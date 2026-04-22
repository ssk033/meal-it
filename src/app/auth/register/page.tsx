import Link from "next/link";
import { RegisterForm } from "@/components/auth/register-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Utensils } from "lucide-react";

export default function RegisterPage() {
  return (
    <div className="relative flex min-h-screen items-center justify-center bg-[var(--background)] p-4 sm:p-6 lg:p-8">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-[calc(50%-30rem)] top-0 h-[45rem] w-[80rem] -translate-x-1/2 rotate-[30deg] bg-[var(--accent-muted)] opacity-30 blur-3xl sm:left-[calc(50%-40rem)]"></div>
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
        
        <Card className="w-full border-[var(--border-subtle)] bg-[var(--surface)] shadow-xl backdrop-blur-sm text-[var(--foreground)]">
          <CardHeader className="space-y-4 text-center pb-4">
            <CardTitle className="mt-2 text-2xl font-bold text-[var(--foreground)]">Join Meal-IT!!</CardTitle>
            <CardDescription className="text-[var(--muted-text)]">
              Create an account to start your personalized cooking journey
            </CardDescription>
          </CardHeader>
          <CardContent>
            <RegisterForm />
            <div className="mt-6 text-center text-sm text-[var(--foreground)]">
              Already have an account?{" "}
              <Link href="/auth/login" className="font-medium text-[var(--accent)] hover:opacity-80">
                Sign in
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
} 