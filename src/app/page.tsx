import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Camera, Utensils, ChefHat, BarChart3 } from "lucide-react";
import Image from "next/image";
import { ThemeToggle } from "@/components/chatbot-chef/theme-toggle";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--background)] text-[var(--foreground)]">
      {/* Navigation Bar */}
      <nav className="sticky top-0 z-50 border-b border-[var(--border-subtle)] bg-[var(--surface)]/90 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2 text-2xl font-bold text-[var(--foreground)]">
            <div className="flex items-center justify-center rounded-lg chef-icon-badge p-1">
              <Utensils size={24} />
            </div>
            <span>Meal-IT!!</span>
          </div>
          
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Button asChild variant="outline" size="sm" className="border-[var(--border-subtle)] text-[var(--foreground)] hover:bg-[var(--surface-muted)]">
              <Link href="/chat-bot-chef">
                Talk to Chef!!
              </Link>
            </Button>
            <Button asChild variant="default" size="sm" className="bg-[var(--user-bubble-bg)] text-[var(--user-bubble-fg)] hover:opacity-90">
              <Link href="/auth/login">
                Sign In
              </Link>
            </Button>
            <Button asChild variant="default" size="sm" className="bg-[var(--user-bubble-bg)] text-[var(--user-bubble-fg)] hover:opacity-90">
              <Link href="/auth/register">
                Get Started
              </Link>
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative overflow-hidden py-20 sm:py-28">
        {/* Background Elements */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute left-[calc(50%-30rem)] top-0 h-[45rem] w-[80rem] -translate-x-1/2 rotate-[25deg] bg-[var(--accent-muted)] opacity-30 blur-3xl sm:left-[calc(50%-40rem)]"></div>
          <div className="absolute right-[calc(50%-30rem)] top-10 h-[40rem] w-[80rem] translate-x-1/2 rotate-[15deg] bg-[var(--surface-muted)] opacity-40 blur-3xl sm:right-[calc(50%-40rem)]"></div>
        </div>

        <div className="container relative mx-auto px-6 lg:px-8">
          {/* Food Images - Left Side (Meats) */}
          <div className="absolute left-24 md:left-32 lg:left-48 top-1/2 -translate-y-1/2 hidden md:block z-10">
            <div className="mb-6">
              <Image
                src="/beef.png"
                alt="Raw beef"
                width={176}
                height={176}
                className="w-36 lg:w-44 h-auto object-contain"
              />
            </div>
            <div>
              <Image
                src="/chicken.png"
                alt="Raw chicken"
                width={176}
                height={176}
                className="w-36 lg:w-44 h-auto object-contain"
              />
            </div>
          </div>
          
          {/* Food Images - Right Side (Vegetables and Fruits) */}
          <div className="absolute top-1/2 right-24 z-10 hidden -translate-y-[60%] md:right-32 md:block lg:right-48">
            <div className="mb-6">
              <Image
                src="/vegetables.png"
                alt="Fresh vegetables"
                width={192}
                height={192}
                className="w-40 lg:w-48 h-auto object-contain"
              />
            </div>
            <div>
              <Image
                src="/fruits.png"
                alt="Fresh fruits"
                width={192}
                height={192}
                className="w-40 lg:w-48 h-auto object-contain"
              />
            </div>
          </div>
          
          {/* Hero Text Content */}
          <div className="relative z-0 mx-auto max-w-3xl px-4 text-center md:max-w-lg lg:max-w-2xl">
            <h1 className="mb-8 text-5xl font-bold tracking-tight text-[var(--foreground)] sm:text-6xl">
              <span className="block">Create a Meal Plan</span>
              <span className="mt-2 block text-[var(--accent)]">
                Tailored For You
              </span>
            </h1>
            <p className="mb-10 text-xl leading-8 text-[var(--muted-text)]">
              Plan delicious, nutritious meals based on your ingredients, preferences,
              and dietary needs with our intelligent AI Agent.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button 
                asChild 
                size="lg" 
                className="rounded-xl bg-[var(--user-bubble-bg)] px-8 py-6 text-lg text-[var(--user-bubble-fg)] shadow-lg transition-all hover:opacity-90 hover:shadow-xl"
              >
                <Link href="/auth/register" className="flex items-center space-x-2">
                  <span>Get Started</span>
                  <ArrowRight size={18} />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Features Section */}
      <section className="relative bg-[var(--surface)] py-20">
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute right-[calc(50%-10rem)] bottom-0 h-[20rem] w-[60rem] translate-x-1/2 bg-[var(--accent-muted)] opacity-20 blur-3xl sm:right-[calc(50%-30rem)]"></div>
        </div>
        
        <div className="container mx-auto px-6 lg:px-8">
          <h2 className="mb-4 text-center text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl">Key Features</h2>
          <p className="mx-auto mb-16 max-w-2xl text-center text-lg text-[var(--muted-text)]">
            Discover how our meal planner can transform your cooking and eating experience
          </p>
          
          <div className="grid gap-10 md:grid-cols-3">
            <div className="group relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-muted)] p-8 shadow-sm transition-all hover:shadow-md">
              <div className="chef-icon-badge relative mb-6 flex h-14 w-14 items-center justify-center rounded-xl">
                <Camera className="h-6 w-6" />
              </div>
              <h3 className="mb-3 text-xl font-semibold text-[var(--foreground)]">Ingredient Recognition</h3>
              <p className="text-[var(--muted-text)]">Upload photos of your ingredients and our AI will identify them to help create delicious meal plans using what you already have.</p>
            </div>
            
            <div className="group relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-muted)] p-8 shadow-sm transition-all hover:shadow-md">
              <div className="chef-icon-badge relative mb-6 flex h-14 w-14 items-center justify-center rounded-xl">
                <ChefHat className="h-6 w-6" />
              </div>
              <h3 className="mb-3 text-xl font-semibold text-[var(--foreground)]">Personalized Meal Plans</h3>
              <p className="text-[var(--muted-text)]">Get custom meal plans based on your dietary preferences, allergies, and nutritional goals tailored to your specific needs.</p>
            </div>
            
            <div className="group relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-muted)] p-8 shadow-sm transition-all hover:shadow-md">
              <div className="chef-icon-badge relative mb-6 flex h-14 w-14 items-center justify-center rounded-xl">
                <BarChart3 className="h-6 w-6" />
              </div>
              <h3 className="mb-3 text-xl font-semibold text-[var(--foreground)]">Nutrition Tracking</h3>
              <p className="text-[var(--muted-text)]">Track your daily calorie and macro intake by simply taking pictures of your meals for effortless nutritional monitoring.</p>
            </div>
          </div>
        </div>
      </section>
      
      {/* How It Works Section */}
      <section className="bg-[var(--background)] py-20">
        <div className="container mx-auto px-6 lg:px-8">
          <h2 className="mb-4 text-center text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl">How It Works</h2>
          <p className="mx-auto mb-16 max-w-2xl text-center text-lg text-[var(--muted-text)]">
            Three simple steps to get personalized meal plans
          </p>
          
          <div className="grid gap-8 md:grid-cols-3">
            <div className="relative">
              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[var(--user-bubble-bg)] text-2xl font-bold text-[var(--user-bubble-fg)]">1</div>
                <h3 className="mb-3 text-xl font-semibold text-[var(--foreground)]">Add Your Ingredients</h3>
                <p className="text-[var(--muted-text)]">Take a photo of your ingredients or add them manually to get started.</p>
              </div>
            </div>
            
            <div className="relative">
              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[var(--user-bubble-bg)] text-2xl font-bold text-[var(--user-bubble-fg)]">2</div>
                <h3 className="mb-3 text-xl font-semibold text-[var(--foreground)]">Set Your Preferences</h3>
                <p className="text-[var(--muted-text)]">Tell us about your dietary restrictions, allergies, and protein goals.</p>
              </div>
            </div>
            
            <div className="relative">
              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[var(--user-bubble-bg)] text-2xl font-bold text-[var(--user-bubble-fg)]">3</div>
                <h3 className="mb-3 text-xl font-semibold text-[var(--foreground)]">Get Your Meal Plan</h3>
                <p className="text-[var(--muted-text)]">Receive a customized weekly meal plan optimized for your needs.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-[var(--surface)] py-16 text-[var(--foreground)]">
        <div className="container mx-auto px-6 lg:px-8 text-center">
          <h2 className="mb-4 text-3xl font-bold sm:text-4xl">Ready to transform your meal planning?</h2>
          <p className="mx-auto mb-8 max-w-2xl text-lg">
            Join now and discover the easiest way to plan delicious, nutritious meals that match your lifestyle.
          </p>
          <Button asChild variant="default" size="lg" className="bg-[var(--user-bubble-bg)] px-8 text-[var(--user-bubble-fg)] hover:opacity-90">
            <Link href="/auth/register" className="flex items-center">
              Get Started 
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <p className="mt-4 text-sm text-[var(--muted-text)]">
            Meal-IT!! - made by Sanidhya Singh
          </p>
        </div>
      </section>
    </div>
  );
}
