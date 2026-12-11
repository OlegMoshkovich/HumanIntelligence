"use client";

import { useEffect, useId, useRef, useState } from "react";

export const rsvpEvents = [
  {
    id: "dec15-workshops",
    label: "Interdisciplinary Workshops | Dec 15, 14:00–17:00",
  },
  {
    id: "dec15-muhabbet",
    label: "Muhabbet: On the Loss and Creation of Meaning | Dec 15, 18:00–20:00",
  },
  {
    id: "dec16-beyond-words",
    label: "BEYOND WORDS | Dec 16, 10:30–12:30",
  },
  {
    id: "dec16-workshops",
    label: "Interdisciplinary Workshops | Dec 16, 14:00–17:00",
  },
  {
    id: "dec16-muhabbet",
    label: "Muhabbet: Tea & Open Conversations | Dec 16, 18:00–20:00",
  },
] as const;

export type RsvpEventId = (typeof rsvpEvents)[number]["id"];

export function RegisterInterestButton({
  className,
  children,
  session,
}: {
  className?: string;
  children: React.ReactNode;
  session?: RsvpEventId;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button type="button" className={className} onClick={() => setOpen(true)}>
        {children}
      </button>
      {open ? <RegisterDialog session={session} onClose={() => setOpen(false)} /> : null}
    </>
  );
}

function RegisterDialog({
  onClose,
  session,
}: {
  onClose: () => void;
  session?: RsvpEventId;
}) {
  const titleId = useId();
  const listId = useId();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [selected, setSelected] = useState<RsvpEventId[]>(
    session ? [session] : [],
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [message, setMessage] = useState("");
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (menuOpen) {
        setMenuOpen(false);
        return;
      }
      onClose();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen, onClose]);

  useEffect(() => {
    if (!menuOpen) return;
    function onPointerDown(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [menuOpen]);

  function toggleEvent(id: RsvpEventId) {
    setSelected((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  }

  const selectedEvents = rsvpEvents.filter((event) => selected.includes(event.id));
  const trimmedName = name.trim();
  const trimmedEmail = email.trim();
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);
  const canSubmit =
    trimmedName.length > 0 && emailValid && selectedEvents.length > 0 && status !== "sending";
  const summary =
    selectedEvents.length === 0
      ? "Select an event"
      : selectedEvents.length === 1
        ? selectedEvents[0].label
        : `${selectedEvents[0].label}, +${selectedEvents.length - 1}`;

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canSubmit) return;
    setStatus("sending");
    setMessage("");
    const sessions = selectedEvents.map((item) => item.label);
    const response = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: trimmedName,
        email: trimmedEmail,
        sessions,
      }),
    });
    const payload = (await response.json().catch(() => null)) as { error?: string } | null;
    if (!response.ok) {
      setStatus("error");
      setMessage(payload?.error ?? "Something went wrong. Please try again.");
      return;
    }
    setStatus("sent");
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-5"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="w-full max-w-[420px] bg-background px-6 py-7 text-black"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <h2 id={titleId} className="text-[24px] leading-[30px] font-bold tracking-[-0.72px]">
            Register your interest
          </h2>
          <button
            type="button"
            className="flex h-[18px] w-7 shrink-0 items-center justify-center"
            onClick={onClose}
            aria-label="Close"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <line x1="2" y1="2" x2="16" y2="16" stroke="black" strokeWidth="2" />
              <line x1="16" y1="2" x2="2" y2="16" stroke="black" strokeWidth="2" />
            </svg>
          </button>
        </div>
        {status === "sent" ? (
          <p className="mt-6 text-[16px] leading-[26px]">
            Thank you. Your interest has been sent.
          </p>
        ) : (
          <form className="mt-6 grid gap-4" onSubmit={onSubmit}>
            <label className="grid gap-2 text-[14px] font-medium">
              Name
              <input
                name="name"
                required
                autoComplete="name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="h-12 rounded-xl bg-white px-3 text-[16px] font-normal outline-none"
              />
            </label>
            <label className="grid gap-2 text-[14px] font-medium">
              Email address
              <input
                name="email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="h-12 rounded-xl bg-white px-3 text-[16px] font-normal outline-none"
              />
            </label>
            <div className="grid gap-2 text-[14px] font-medium" ref={menuRef}>
              <span id={`${listId}-label`}>I&apos;m interested in attending</span>
              <button
                type="button"
                aria-haspopup="listbox"
                aria-expanded={menuOpen}
                aria-controls={listId}
                aria-labelledby={`${listId}-label`}
                onClick={() => setMenuOpen((open) => !open)}
                className="flex h-12 w-full items-center justify-between gap-3 rounded-xl bg-white px-3 text-left text-[14px] font-normal"
              >
                <span
                  className={`min-w-0 truncate ${
                    selectedEvents.length === 0 ? "text-black/45" : "text-black"
                  }`}
                >
                  {summary}
                </span>
                <svg
                  width="12"
                  height="8"
                  viewBox="0 0 12 8"
                  aria-hidden="true"
                  className={`shrink-0 transition-transform ${menuOpen ? "rotate-180" : ""}`}
                >
                  <path d="M1 1.5L6 6.5L11 1.5" fill="none" stroke="black" strokeWidth="1.5" />
                </svg>
              </button>
              {menuOpen ? (
                <ul
                  id={listId}
                  role="listbox"
                  aria-multiselectable="true"
                  aria-labelledby={`${listId}-label`}
                  className="overflow-hidden rounded-xl bg-white py-1 shadow-[0_8px_24px_rgba(0,0,0,0.12)]"
                >
                  {rsvpEvents.map((event) => {
                    const checked = selected.includes(event.id);
                    return (
                      <li key={event.id} role="option" aria-selected={checked}>
                        <button
                          type="button"
                          onClick={() => toggleEvent(event.id)}
                          className="flex w-full items-start gap-3 px-3 py-2.5 text-left text-[13px] leading-[18px] font-normal"
                        >
                          <span
                            className={`mt-0.5 flex size-[16px] shrink-0 items-center justify-center rounded-[3px] border ${
                              checked
                                ? "border-accent bg-accent text-white"
                                : "border-black/35 bg-white"
                            }`}
                            aria-hidden="true"
                          >
                            {checked ? (
                              <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                                <path
                                  d="M1 3.5L3.8 6.5L9 1"
                                  stroke="currentColor"
                                  strokeWidth="1.6"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            ) : null}
                          </span>
                          <span>{event.label}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              ) : null}
            </div>
            {status === "error" ? (
              <p className="text-[14px] leading-normal text-accent">{message}</p>
            ) : null}
            <button
              type="submit"
              disabled={!canSubmit}
              className="mt-2 inline-flex h-[46px] items-center justify-center rounded-[20px] bg-black px-7 text-[16px] font-medium text-white disabled:opacity-40"
            >
              {status === "sending" ? "Sending…" : "Submit"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
