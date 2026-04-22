"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Loader2 } from "lucide-react";
import Link from "next/link";
import ChatInterface from "@/components/chat/chat-interface";

// Component to handle the search params loading
function MealPlanChatContent() {
  const searchParams = useSearchParams();
  const [planData, setPlanData] = useState<{
    ingredients: string[];
    dietaryRestrictions: string[];
    allergies: string[];
    proteinTarget?: number;
  } | null>(null);

  useEffect(() => {
    // Try to load data from URL params first
    const ingredientsParam = searchParams.get("ingredients");
    const dietaryRestrictionsParam = searchParams.get("dietaryRestrictions");
    const allergiesParam = searchParams.get("allergies");
    const proteinTargetParam = searchParams.get("proteinTarget");

    if (ingredientsParam) {
      // Data is in URL params
      setPlanData({
        ingredients: ingredientsParam.split(","),
        dietaryRestrictions: dietaryRestrictionsParam?.split(",") || [],
        allergies: allergiesParam?.split(",") || [],
        proteinTarget: proteinTargetParam ? parseInt(proteinTargetParam) : undefined,
      });
    } else {
      // Try to load from localStorage
      const storedData = localStorage.getItem("mealPlanData");
      if (storedData) {
        setPlanData(JSON.parse(storedData));
      }
    }
  }, [searchParams]);

  if (!planData) {
    return (
      <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
        <div className="container mx-auto max-w-4xl py-10 px-4">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">No Meal Plan Data Found</h1>
            <p className="mb-6">
              It looks like you haven&apos;t created a meal plan yet, or the data was lost.
            </p>
            <Link href="/meal-plan/create">
              <Button className="bg-[var(--user-bubble-bg)] text-[var(--user-bubble-fg)] hover:opacity-90">Create a Meal Plan</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8 flex w-full items-center justify-between border-b border-[var(--border-subtle)] pb-4">
          <div className="flex items-center">
            <Link href="/dashboard" className="flex items-center gap-2 text-[var(--foreground)] transition-colors hover:opacity-80">
              <div className="mr-2 flex items-center justify-center rounded-lg chef-icon-badge p-1">
                <ArrowLeft size={24} />
              </div>
              <span className="text-3xl font-bold">Create Your Meal Plan</span>
            </Link>
          </div>
        </div>

        <div className="w-full mx-auto">
          <ChatInterface 
            initialMessage="Generate a meal plan for me"
            ingredients={planData.ingredients}
            dietaryRestrictions={planData.dietaryRestrictions}
            allergies={planData.allergies}
            proteinTarget={planData.proteinTarget}
          />
        </div>
      </div>
    </div>
  );
}

export default function MealPlanChatPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[var(--background)] text-[var(--foreground)]">
          <Loader2 className="h-12 w-12 animate-spin text-[var(--accent)]" />
          <span className="ml-3 text-xl">Loading meal plan data...</span>
        </div>
      }
    >
      <MealPlanChatContent />
    </Suspense>
  );
} 