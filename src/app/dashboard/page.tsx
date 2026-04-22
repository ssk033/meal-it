import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import LogoutButton from "@/components/auth/logout-button";
import { MessageCircle, Utensils } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <div className="container mx-auto px-4 py-8 flex flex-col items-center">
        <div className="mb-12 flex w-full items-center justify-between border-b border-[var(--border-subtle)] pb-4">
          <div className="flex items-center">
            <div className="mr-2 flex items-center justify-center rounded-lg chef-icon-badge p-1">
              <Utensils size={24} />
            </div>
            <h1 className="text-3xl font-bold text-[var(--foreground)]">Meal-IT!!</h1>
          </div>
          <div className="flex items-center gap-3">
            <Button asChild className="bg-[var(--user-bubble-bg)] px-4 py-2 text-base text-[var(--user-bubble-fg)] hover:opacity-90">
              <Link href="/chat-bot-chef" className="flex items-center gap-2">
                <MessageCircle size={16} />
                Talk to Chef!!
              </Link>
            </Button>
            <LogoutButton className="bg-[var(--user-bubble-bg)] px-4 py-2 text-base text-[var(--user-bubble-fg)] hover:opacity-90" />
          </div>
        </div>
        
        <div className="grid gap-8 grid-cols-3 py-8 place-items-center w-full max-w-8xl mx-auto">
          <Card className="mx-auto flex h-full max-h-[500px] w-full flex-col border-[var(--border-subtle)] bg-[var(--surface)] shadow-lg">
            <CardHeader className="pb-2">
              <CardTitle className="text-2xl font-bold">
                <div className="text-[var(--foreground)]">
                  Create Meal Plan
                </div>
              </CardTitle>
              <CardDescription className="text-lg text-[var(--muted-text)]">
                Generate a personalized meal plan
                based on your ingredients
                and preferences
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-grow pb-6">
              <p className="text-lg text-[var(--muted-text)]">
                Upload ingredient photos or list them manually,
                add your preferences, and get a custom meal plan.
              </p>
            </CardContent>
            <CardFooter className="w-full pt-4">
              <Button asChild className="w-full bg-[var(--user-bubble-bg)] py-6 text-lg text-[var(--user-bubble-fg)] hover:opacity-90">
                <Link href="/meal-plan/create">Create A New Meal Plan</Link>
              </Button>
            </CardFooter>
          </Card>
          
          <Card className="mx-auto flex h-full max-h-[500px] w-full flex-col border-[var(--border-subtle)] bg-[var(--surface)] shadow-lg">
            <CardHeader className="pb-2">
              <CardTitle className="text-2xl font-bold">
                <div className="text-[var(--foreground)]">
                  My Meal Plans
                </div>
              </CardTitle>
              <CardDescription className="text-lg text-[var(--muted-text)]">
                View and manage
                your saved
                meal plans
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-grow pb-6">
              <p className="text-lg text-[var(--muted-text)]">
                Access your previously saved meal plans,
                modify them, or create new ones.
              </p>
            </CardContent>
            <CardFooter className="w-full pt-4">
              <Button asChild className="w-full bg-[var(--user-bubble-bg)] py-6 text-lg text-[var(--user-bubble-fg)] hover:opacity-90">
                <Link href="/meal-plan/saved">View Saved Meal Plans</Link>
              </Button>
            </CardFooter>
          </Card>
          
          <Card className="mx-auto flex h-full max-h-[500px] w-full flex-col border-[var(--border-subtle)] bg-[var(--surface)] shadow-lg">
            <CardHeader className="pb-2">
              <CardTitle className="text-2xl font-bold">
                <div className="text-[var(--foreground)]">
                  Track Nutrition
                </div>
              </CardTitle>
              <CardDescription className="text-lg text-[var(--muted-text)]">
                Monitor your
                daily nutrition
                intake
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-grow pb-6">
              <p className="text-lg text-[var(--muted-text)]">
                Upload food photos to identify calories and macros,
                and keep track of your daily nutritional intake.
              </p>
            </CardContent>
            <CardFooter className="w-full pt-4">
              <Button asChild className="w-full bg-[var(--user-bubble-bg)] py-6 text-lg text-[var(--user-bubble-fg)] hover:opacity-90">
                <Link href="/nutrition/tracker">Track Nutrition</Link>
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}