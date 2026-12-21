"use client";

import { useEffect, useState } from "react";

import Image from "next/image";

import { Award, X, ZoomIn } from "lucide-react";

interface ZoomableAvatarProps {
  src: string | null;
  name: string;
  initials: string;
  title?: string | null;
  tierLabel?: string;
  isSenior?: boolean;
  toneClass?: string;
  sizeClass?: string;
  sizes?: string;
}

export function ZoomableAvatar({
  src,
  name,
  initials,
  title,
  tierLabel,
  isSenior = false,
  toneClass = "from-blue-600 to-indigo-600",
  sizeClass = "size-14",
  sizes = "56px",
}: ZoomableAvatarProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  if (!src) {
    return (
      <div
        className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br text-sm font-bold text-white shadow-sm ${sizeClass} ${
          isSenior
            ? "ring-2 ring-amber-400/70 ring-offset-2 dark:ring-offset-slate-900"
            : ""
        } ${toneClass}`}
      >
        <span>{initials}</span>
      </div>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={name}
        className={`group/avatar relative flex shrink-0 cursor-zoom-in items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br text-sm font-bold text-white shadow-sm transition-transform duration-200 hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${sizeClass} ${
          isSenior
            ? "ring-2 ring-amber-400/70 ring-offset-2 dark:ring-offset-slate-900"
            : ""
        } ${toneClass}`}
      >
        <Image
          src={src}
          alt={name}
          fill
          sizes={sizes}
          unoptimized
          className="object-cover transition-transform duration-300 ease-out group-hover/avatar:scale-110"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center bg-slate-950/0 opacity-0 transition-all duration-200 group-hover/avatar:bg-slate-950/25 group-hover/avatar:opacity-100"
        >
          <span className="flex size-6 items-center justify-center rounded-full bg-slate-950/70 text-white shadow-sm backdrop-blur-xs">
            <ZoomIn className="size-3.5" />
          </span>
        </span>
      </button>

      {open ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={name}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-md transition-opacity"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex w-full max-w-sm flex-col items-center rounded-3xl border border-white/15 bg-white/95 p-6 text-center shadow-2xl dark:border-slate-700/80 dark:bg-slate-900/95"
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close"
              className="text-muted-foreground hover:bg-muted hover:text-foreground absolute top-4 right-4 flex size-8 items-center justify-center rounded-full transition-colors"
            >
              <X className="size-4" />
            </button>

            <div
              className={`relative mt-2 size-64 overflow-hidden rounded-3xl bg-white shadow-xl sm:size-72 ${
                isSenior
                  ? "ring-4 ring-amber-400/75"
                  : "ring-2 ring-blue-200 dark:ring-slate-700"
              }`}
            >
              <Image
                src={src}
                alt={name}
                fill
                sizes="288px"
                unoptimized
                className="object-cover"
              />
            </div>

            <div className="mt-5 flex flex-col items-center gap-1.5">
              <div className="flex flex-wrap items-center justify-center gap-2">
                <h3 className="text-foreground text-xl font-bold tracking-tight">
                  {name}
                </h3>
                {tierLabel ? (
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      isSenior
                        ? "bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300"
                        : "bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300"
                    }`}
                  >
                    <Award className="size-3" />
                    {tierLabel}
                  </span>
                ) : null}
              </div>
              {title ? (
                <p className="text-muted-foreground max-w-xs text-xs leading-relaxed">
                  {title}
                </p>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
