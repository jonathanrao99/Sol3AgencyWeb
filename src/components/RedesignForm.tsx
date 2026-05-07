"use client";

import { useState } from "react";
import { ButtonLink } from "@/components/ButtonLink";

export function RedesignForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">(
    "idle",
  );

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      website: (form.elements.namedItem("website") as HTMLInputElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement)
        .value,
    };
    try {
      const res = await fetch("/api/redesign", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("bad");
      setStatus("ok");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <form
      className="mx-auto max-w-xl space-y-4 rounded-[var(--radius-card)] border border-border bg-surface p-6 shadow-[var(--shadow-card)] tablet:p-8"
      onSubmit={onSubmit}
    >
      <div>
        <label className="text-sm font-medium text-ink" htmlFor="name">
          Name
        </label>
        <input
          required
          className="mt-1 w-full rounded-xl border border-border bg-page px-4 py-3 text-[15px] text-ink outline-none ring-ink/20 focus:ring-2"
          id="name"
          name="name"
          type="text"
        />
      </div>
      <div>
        <label className="text-sm font-medium text-ink" htmlFor="email">
          Email
        </label>
        <input
          required
          className="mt-1 w-full rounded-xl border border-border bg-page px-4 py-3 text-[15px] text-ink outline-none ring-ink/20 focus:ring-2"
          id="email"
          name="email"
          type="email"
        />
      </div>
      <div>
        <label className="text-sm font-medium text-ink" htmlFor="website">
          Current website
        </label>
        <input
          className="mt-1 w-full rounded-xl border border-border bg-page px-4 py-3 text-[15px] text-ink outline-none ring-ink/20 focus:ring-2"
          id="website"
          name="website"
          placeholder="https://"
          type="url"
        />
      </div>
      <div>
        <label className="text-sm font-medium text-ink" htmlFor="message">
          What should we redesign?
        </label>
        <textarea
          required
          className="mt-1 min-h-[120px] w-full resize-y rounded-xl border border-border bg-page px-4 py-3 text-[15px] text-ink outline-none ring-ink/20 focus:ring-2"
          id="message"
          name="message"
        />
      </div>
      <div className="flex flex-col gap-3 tablet:flex-row tablet:items-center tablet:justify-between">
        <button
          className="rounded-full bg-ink px-6 py-3 text-[15px] font-medium text-white disabled:opacity-60"
          disabled={status === "sending"}
          type="submit"
        >
          {status === "sending" ? "Sending…" : "Request free redesign"}
        </button>
        <ButtonLink href="/book-a-call" variant="ghost">
          Prefer to book a call?
        </ButtonLink>
      </div>
      {status === "ok" ? (
        <p className="text-sm text-green-700">
          Thanks — we&apos;ll get back to you shortly.
        </p>
      ) : null}
      {status === "error" ? (
        <p className="text-sm text-red-700">
          Something went wrong. Please try again or email us directly.
        </p>
      ) : null}
    </form>
  );
}
