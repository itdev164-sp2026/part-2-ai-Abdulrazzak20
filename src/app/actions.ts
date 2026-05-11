"use server"

import { z } from "zod"

import { projectSchema } from "@/lib/schemas"
import { createServerActionClient } from "@/lib/supabase/server-action"

export type CreateProjectResult =
  | { success: true }
  | { success: false; error: { message: string } }

export async function createProject(data: z.infer<typeof projectSchema>): Promise<CreateProjectResult> {
  const parsed = projectSchema.safeParse(data)

  if (!parsed.success) {
    return {
      success: false,
      error: {
        message: parsed.error.issues?.map((item) => item.message).join(", ") || "Invalid project data",
      },
    }
  }

  const supabase = await createServerActionClient()

  const { error } = await supabase.from("projects").insert(parsed.data)

  if (error) {
    return { success: false, error: { message: error.message } }
  }

  return { success: true }
}
