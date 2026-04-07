"use client"

import { shortenUrl } from "@/app/tools/url-shortener/actions"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useActionState } from "react"
import { useFormStatus } from "react-dom"
import { ResultCard } from "./ResultCard"

function SubmitButton() {
  const { pending } = useFormStatus()
  return (
    <Button
      type="submit"
      disabled={pending}
      className="bg-accent-blue hover:bg-accent-blue-hover w-full sm:w-auto"
    >
      {pending ? "Shortening…" : "Shorten"}
    </Button>
  )
}

export function ShortenForm() {
  const [state, formAction, pending] = useActionState(shortenUrl, null)

  return (
    <div className="space-y-8">
      <form action={formAction} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="url">Paste your URL</Label>
          <Input
            id="url"
            name="url"
            type="url"
            placeholder="https://example.com/very/long/path"
            required
            autoComplete="url"
            disabled={pending}
            className="bg-muted border-border"
          />
        </div>
        {state?.error ? (
          <p className="text-error text-sm" role="alert">
            {state.error}
          </p>
        ) : null}
        <SubmitButton />
      </form>
      {state?.slug ? <ResultCard slug={state.slug} /> : null}
    </div>
  )
}
