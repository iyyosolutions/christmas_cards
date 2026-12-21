"use client";

import { useState, type FormEvent } from "react";
import { updatePassword } from "@/app/actions/auth";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/field";
import { LoadingOverlay } from "@/components/ui/loading-state";

export function ResetPasswordForm() {
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError(null);
    const result = await updatePassword(new FormData(event.currentTarget));
    if (result?.error) setError(result.error);
    setPending(false);
  }

  return (
    <form onSubmit={onSubmit} className="relative space-y-4 rounded-[28px] border border-ink/10 bg-cream/90 p-6 shadow-sm">
      <LoadingOverlay show={pending} label="Saving…" />
      <div>
        <Label htmlFor="password">New password</Label>
        <Input id="password" name="password" type="password" autoComplete="new-password" minLength={8} required />
      </div>
      <div>
        <Label htmlFor="confirmPassword">Confirm password</Label>
        <Input id="confirmPassword" name="confirmPassword" type="password" autoComplete="new-password" minLength={8} required />
      </div>
      {error && <p className="text-sm text-berry">{error}</p>}
      <Button type="submit" className="w-full" pending={pending}>
        {pending ? "Saving…" : "Save password"}
      </Button>
    </form>
  );
}
