"use client";

import { LogOut } from "lucide-react";
import { signOut } from "@/app/auth-actions";
import { Button } from "@/components/ui/button";
import { useActionState } from "react";
import { toast } from "sonner";

export function SignOutButton() {
  const [, signOutAction, isPending] = useActionState(
    async (prevState: any) => {
      const result = await signOut();
      if (!result.success) {
        toast.error(result.error);
      }
      return result;
    },
    null
  );

  return (
    <form action={signOutAction} className="w-full">
      <Button
        type="submit"
        variant="outline"
        size="sm"
        disabled={isPending}
        className="w-full gap-2"
      >
        <LogOut className="h-4 w-4" />
        <span>{isPending ? "Signing out..." : "Sign Out"}</span>
      </Button>
    </form>
  );
}
