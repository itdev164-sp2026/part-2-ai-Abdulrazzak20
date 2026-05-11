"use server";

import { createServerActionClient } from "@/lib/supabase/server-action";
import { redirect } from "next/navigation";
import { z } from "zod";

const authSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export type AuthResult =
  | { success: true }
  | { success: false; error: string };

export async function signIn(
  data: z.infer<typeof authSchema>
): Promise<AuthResult> {
  const parsed = authSchema.safeParse(data);

  if (!parsed.success) {
    return {
      success: false,
      error:
        parsed.error.issues?.map((item) => item.message).join(", ") ||
        "Invalid input",
    };
  }

  const supabase = await createServerActionClient();

  const { error } = await supabase.auth.signInWithPassword({
    email: parsed.data.email,
    password: parsed.data.password,
  });

  if (error) {
    return { success: false, error: error.message };
  }

  redirect("/");
}

export async function signUp(
  data: z.infer<typeof authSchema>
): Promise<AuthResult> {
  const parsed = authSchema.safeParse(data);

  if (!parsed.success) {
    return {
      success: false,
      error:
        parsed.error.issues?.map((item) => item.message).join(", ") ||
        "Invalid input",
    };
  }

  const supabase = await createServerActionClient();

  const { error } = await supabase.auth.signUp({
    email: parsed.data.email,
    password: parsed.data.password,
  });

  if (error) {
    return { success: false, error: error.message };
  }

  redirect("/");
}

export async function signOut(): Promise<AuthResult> {
  const supabase = await createServerActionClient();

  const { error } = await supabase.auth.signOut();

  if (error) {
    return { success: false, error: error.message };
  }

  redirect("/login");
}
