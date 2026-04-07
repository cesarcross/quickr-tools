"use server"

import { createClient, isSupabaseConfigured } from "@/lib/supabase/server"
import { customAlphabet } from "nanoid"

const nanoid = customAlphabet(
  "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ",
  6,
)

function isValidUrl(value: string): boolean {
  try {
    const u = new URL(value)
    return u.protocol === "http:" || u.protocol === "https:"
  } catch {
    return false
  }
}

export async function shortenUrl(
  _prev: { error?: string; slug?: string } | null,
  formData: FormData,
): Promise<{ error?: string; slug?: string }> {
  const raw = formData.get("url")
  const url = typeof raw === "string" ? raw.trim() : ""
  if (!url) {
    return { error: "Enter a URL" }
  }
  if (!isValidUrl(url)) {
    return { error: "Use a full link starting with http:// or https://" }
  }

  if (!isSupabaseConfigured()) {
    return {
      error:
        "Short links aren’t available here yet. The person who runs this site still needs to turn that feature on.",
    }
  }

  try {
    const supabase = await createClient()
    for (let attempt = 0; attempt < 5; attempt++) {
      const slug = nanoid()
      const { error } = await supabase.from("links").insert({
        slug,
        original_url: url,
      })
      if (!error) {
        return { slug }
      }
      if (error.code !== "23505") {
        return { error: "Could not save. Try again." }
      }
    }
    return { error: "Could not generate a unique link. Try again." }
  } catch {
    return {
      error: "We couldn’t save your link. Please try again in a moment.",
    }
  }
}
