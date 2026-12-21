"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { requestPasswordReset } from "@/app/actions/auth";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/field";
import { LoadingOverlay } from "@/components/ui/loading-state";

export function ForgotPasswordForm() {
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError(null);
    setMessage(null);
    const result = await requestPasswordReset(new FormData(event.currentTarget));
    if (result.error) setError(result.error);
    if (result.message) setMessage(result.message);
    setPending(false);
  }

  return (
    <form onSubmit={onSubmit} className="relative space-y-4 rounded-[28px] border border-ink/10 bg-cream/90 p-6 shadow-sm">
      <LoadingOverlay show={pending} label="Sending…" />
      <div>
        <Label htmlFor="email">Email address</Label>
        <Input id="email" name="email" type="email" autoComplete="email" required />
      </div>
      {error && <p className="text-sm text-berry">{error}</p>}
      {message && <p className="text-sm text-pine">{message}</p>}
      <Button type="submit" className="w-full" pending={pending}>
        {pending ? "Sending…" : "Send reset link"}
      </Button>
      <p className="text-center text-sm text-ink/60">
        <Link href="/login" className="underline">
          Back to sign in
        </Link>
      </p>
    </form>
  );
}
