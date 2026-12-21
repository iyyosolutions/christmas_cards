"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { signIn, signUp } from "@/app/actions/auth";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/field";
import { LoadingOverlay } from "@/components/ui/loading-state";

export function AuthForm({
  mode,
  nextPath = "/templates",
}: {
  mode: "signin" | "signup";
  nextPath?: string;
}) {
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError(null);
    const formData = new FormData(event.currentTarget);
    const result = mode === "signup" ? await signUp(formData) : await signIn(formData);
    if (result && "error" in result && result.error) {
      setError(result.error);
      setPending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="relative space-y-4 rounded-[28px] border border-ink/10 bg-cream/90 p-6 shadow-sm">
      <LoadingOverlay show={pending} label={mode === "signup" ? "Creating your account…" : "Signing you in…"} />
      {mode === "signup" && (
        <div>
          <Label htmlFor="fullName">Full name</Label>
          <Input id="fullName" name="fullName" autoComplete="name" placeholder="Ada Lovelace" />
        </div>
      )}
      <div>
        <Label htmlFor="email">Email address</Label>
        <Input id="email" name="email" type="email" autoComplete="email" required />
      </div>
      <input type="hidden" name="next" value={nextPath} />
      {error && <p className="text-sm text-berry">{error}</p>}
      <Button type="submit" className="w-full" pending={pending}>
        {pending ? "Please wait…" : "Continue"}
      </Button>
      <p className="text-center text-sm text-ink/60">
        {mode === "signup" ? (
          <Link href={`/login?next=${encodeURIComponent(nextPath)}`} className="underline">
            Already used this email
          </Link>
        ) : (
          <Link href={`/signup?next=${encodeURIComponent(nextPath)}`} className="underline">
            First time here
          </Link>
        )}
      </p>
    </form>
  );
}
