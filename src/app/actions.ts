"use server"

import { z } from "zod"

import { projectSchema } from "@/lib/schemas"
import { supabase } from "@/lib/supabase"

export type CreateProjectResult =
  | { success: true }
  | { success: false; error: { message: string } }

export async function createProject(data: z.infer<typeof projectSchema>): Promise<CreateProjectResult> {
  const parsed = projectSchema.safeParse(data)

  if (!parsed.success) {
    return {
      success: false,
      error: {
        message: parsed.error.errors.map((item) => item.message).join(", ") || "Invalid project data",
      },
    }
  }

  const { error } = await supabase.from("projects").insert(parsed.data)

  if (error) {
    return { success: false, error: { message: error.message } }
  }

  return { success: true }
}
