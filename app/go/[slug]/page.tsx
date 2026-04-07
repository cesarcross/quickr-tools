import { createClient, isSupabaseConfigured } from "@/lib/supabase/server"
import { notFound, redirect } from "next/navigation"

interface GoPageProps {
  params: Promise<{ slug: string }>
}

export default async function GoPage({ params }: GoPageProps) {
  const { slug } = await params
  if (!slug) {
    notFound()
  }

  if (!isSupabaseConfigured()) {
    notFound()
  }

  const supabase = await createClient()
  const { data, error } = await supabase
    .from("links")
    .select("id, original_url, clicks")
    .eq("slug", slug)
    .maybeSingle()

  if (error || !data) {
    notFound()
  }

  const nextClicks = (data.clicks ?? 0) + 1
  await supabase.from("links").update({ clicks: nextClicks }).eq("id", data.id)

  redirect(data.original_url)
}
