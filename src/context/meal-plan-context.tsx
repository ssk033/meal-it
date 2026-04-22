"use client";

import { createContext, useContext, useState } from "react";
import { MealPlan } from "@/types/meal-plan";
import { useUserId } from "@/hooks/use-user-id";
import { toast } from "sonner";

type MealPlanContextType = {
  mealPlans: MealPlan[];
  loading: boolean;
  refreshMealPlans: () => Promise<void>;
  saveMealPlan: (content: string, name?: string) => Promise<MealPlan>;
  updateMealPlanName: (planId: string, newName: string) => Promise<void>;
  deleteMealPlan: (planId: string) => Promise<void>;
  mealPlanCount: number;
};

const MealPlanContext = createContext<MealPlanContextType | undefined>(
  undefined,
);

export function MealPlanProvider({ children }: { children: React.ReactNode }) {
  const [mealPlans, setMealPlans] = useState<MealPlan[]>([]);
  const [loading, setLoading] = useState(false);
  const [mealPlanCount, setMealPlanCount] = useState(0);
  const { userId } = useUserId();

  const refreshMealPlans = async () => {
    if (!userId) {
      toast.error("Please log in to view meal plans.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/meal-plans", { credentials: "include" });
      if (!res.ok) {
        throw new Error("Failed to load meal plans");
      }
      const data = await res.json();
      const plans = (data.plans ?? []) as MealPlan[];
      setMealPlans(plans);
      setMealPlanCount(plans.length);
    } catch (error) {
      console.error("Error fetching meal plans:", error);
      toast.error("Failed to load your meal plans");
    } finally {
      setLoading(false);
    }
  };

  const saveMealPlan = async (
    content: string,
    name?: string,
  ): Promise<MealPlan> => {
    if (!userId) {
      throw new Error("User ID not available");
    }

    const res = await fetch("/api/meal-plans", {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mealPlanContent: content, planName: name }),
    });

    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
      const msg = data.error || "Failed to save meal plan";
      toast.error(msg);
      throw new Error(msg);
    }

    const mealPlan = data.mealPlan as MealPlan;
    await refreshMealPlans();
    return mealPlan;
  };

  const updateMealPlanName = async (
    planId: string,
    newName: string,
  ): Promise<void> => {
    if (!userId) {
      throw new Error("User ID not available");
    }

    const res = await fetch(
      `/api/meal-plans/${encodeURIComponent(planId)}`,
      {
        method: "PATCH",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mp_name: newName }),
      },
    );

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      const msg = data.error || "Failed to update meal plan";
      toast.error(msg);
      throw new Error(msg);
    }

    setMealPlans((prev) =>
      prev.map((plan) =>
        plan.id === planId ? { ...plan, mp_name: newName } : plan,
      ),
    );
    await refreshMealPlans();
  };

  const deleteMealPlan = async (planId: string): Promise<void> => {
    if (!userId) {
      throw new Error("User ID not available");
    }

    const res = await fetch(
      `/api/meal-plans/${encodeURIComponent(planId)}`,
      {
        method: "DELETE",
        credentials: "include",
      },
    );

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      const msg = data.error || "Failed to delete meal plan";
      toast.error(msg);
      throw new Error(msg);
    }

    setMealPlans((prev) => prev.filter((plan) => plan.id !== planId));
    setMealPlanCount((c) => Math.max(0, c - 1));
    await refreshMealPlans();
  };

  return (
    <MealPlanContext.Provider
      value={{
        mealPlans,
        loading,
        refreshMealPlans,
        saveMealPlan,
        updateMealPlanName,
        deleteMealPlan,
        mealPlanCount,
      }}
    >
      {children}
    </MealPlanContext.Provider>
  );
}

export function useMealPlan() {
  const context = useContext(MealPlanContext);
  if (!context) {
    throw new Error("useMealPlan must be used within a MealPlanProvider");
  }
  return context;
}
