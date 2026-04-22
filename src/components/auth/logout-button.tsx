"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useAuth } from "@/context/auth-context";

export default function LogoutButton({ className }: { className?: string }) {
  const router = useRouter();
  const { signOut } = useAuth();

  const handleLogout = async () => {
    try {
      await signOut();
      toast.success("Logged out successfully");
    } catch (error) {
      console.error("Logout error:", error);
      toast.error("An error occurred during logout");
    }
  };

  return (
    <Button 
      className={`bg-[var(--user-bubble-bg)] text-[var(--user-bubble-fg)] hover:opacity-90 ${className}`} 
      onClick={handleLogout}
    >
      Logout
    </Button>
  );
}