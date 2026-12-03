"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";

// Shows every year from December 1 through January 1 (inclusive), based on
// the visitor's local date. Hidden automatically from January 2 onward.
export function isHolidaySeason(date: Date = new Date()): boolean {
  const month = date.getMonth() + 1;
  const day = date.getDate();
  return month === 12 || (month === 1 && day === 1);
}

export function HolidayDialog() {
  // Starts closed so the static (pre-rendered) HTML matches; the date is
  // checked in the browser after mount. Not remembered between visits, so
  // the notice appears on every visit while in season.
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (isHolidaySeason()) setOpen(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-[2px] animate-in fade-in duration-200"
      onClick={(e) => {
        if (e.target === e.currentTarget) setOpen(false);
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="holiday-dialog-title"
        className="relative max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl bg-primary px-6 pb-7 pt-10 text-center text-primary-foreground shadow-2xl animate-in zoom-in-95 duration-200 sm:max-w-lg sm:px-10 sm:pb-9 sm:pt-12"
      >
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close holiday notice"
          autoFocus
          className="absolute right-3 top-3 inline-flex size-10 items-center justify-center rounded-lg border-2 border-white/40 text-white transition-colors hover:bg-white hover:text-primary focus-visible:bg-white focus-visible:text-primary focus-visible:outline-none"
        >
          <X className="size-5" strokeWidth={2.5} aria-hidden />
        </button>

        <h2
          id="holiday-dialog-title"
          className="mb-3 text-2xl font-bold tracking-wide sm:text-3xl"
        >
          Holiday Ordering Notice
        </h2>
        <p className="text-base leading-relaxed sm:text-lg">
          Please order ahead of time for the following holidays to avoid the
          rush:
        </p>
        <ul className="my-4 space-y-1 text-base font-semibold sm:text-lg">
          <li>Christmas Eve</li>
          <li>Christmas Day</li>
          <li>New Year&apos;s Day</li>
        </ul>
        <p className="text-sm opacity-90 sm:text-base">
          Wait times may be longer than usual on these days.
        </p>
        <p className="mt-3 text-base font-medium sm:text-lg">
          Thank you and Happy Holidays!
        </p>
      </div>
    </div>
  );
}
