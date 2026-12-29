"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { OutlinedButton } from "@/components/ui/OutlinedButton";

function safeNextPath(raw: string | null): string {
  if (!raw) return "/dashboard";
  if (!raw.startsWith("/") || raw.startsWith("//") || raw.includes("\\")) {
    return "/dashboard";
  }
  return raw;
}

export default function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function login(demo = false) {
    if (pending) return;
    setError("");
    setPending(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(demo ? { demo: true } : { password }),
      });
      if (!res.ok) {
        setError("Invalid desk password.");
        setPending(false);
        return;
      }
      router.push(safeNextPath(params.get("next")));
      router.refresh();
    } catch {
      setError("Could not reach the desk. Try again.");
      setPending(false);
    }
  }

  return (
    <div className="section-dark flex min-h-screen flex-col justify-end px-6 py-16 md:px-12">
      <p className="font-display text-[48px] leading-[0.9] md:text-[clamp(48px,10vw,160px)]">DESK</p>
      <p className="caption mt-4">Sahani.KE · Maryam Rashid</p>
      <form
        className="mt-10 flex max-w-sm flex-col gap-4"
        onSubmit={(e) => {
          e.preventDefault();
          void login(false);
        }}
      >
        <label className="sr-only" htmlFor="desk-password">
          Desk password
        </label>
        <input
          id="desk-password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Desk password"
          autoComplete="current-password"
          required
          disabled={pending}
        />
        <OutlinedButton type="submit" disabled={pending}>
          {pending ? "Entering…" : "Enter"}
        </OutlinedButton>
        <OutlinedButton type="button" disabled={pending} onClick={() => void login(true)}>
          Continue as Maryam Rashid
        </OutlinedButton>
        {error ? (
          <p className="caption" role="alert">
            {error}
          </p>
        ) : null}
        <p className="caption normal-case">Demo password: sahani · OAuth is the production path.</p>
      </form>
    </div>
  );
}
