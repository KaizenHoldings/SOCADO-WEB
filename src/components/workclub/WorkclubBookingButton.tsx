"use client";

import { useRef, type ReactNode } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { WORKCLUB_RESERVA_URL } from "@/lib/constants/links";

const bookingOrigin = new URL(WORKCLUB_RESERVA_URL).origin;

export function isWorkclubBookingUrl(href: string): boolean {
  try {
    return new URL(href).origin === bookingOrigin;
  } catch {
    return false;
  }
}

interface WorkclubBookingButtonProps {
  children: ReactNode;
  className?: string;
}

export function WorkclubBookingButton({ children, className }: WorkclubBookingButtonProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="dialog"
        onClick={() => dialogRef.current?.showModal()}
        className={`cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${className ?? ""}`}
      >
        {children}
      </button>
      <dialog
        ref={dialogRef}
        aria-label="Workclub próximamente"
        onClose={() => buttonRef.current?.focus()}
        onKeyDown={(event) => {
          // Keep Escape from also closing the pass detail behind this dialog.
          if (event.key === "Escape") event.stopPropagation();
        }}
        className="m-auto w-[calc(100%_-_2rem)] max-w-3xl overflow-hidden rounded-2xl bg-wc-verde backdrop:bg-wc-marron/60"
      >
        <Image
          src="/images/cowork/Proximamente.svg"
          alt="Workclub próximamente"
          width={1920}
          height={1080}
          className="block h-auto max-h-[85dvh] w-full object-contain"
        />
        <button
          type="button"
          aria-label="Cerrar"
          onClick={() => dialogRef.current?.close()}
          className="absolute right-3 top-3 grid size-11 cursor-pointer place-items-center rounded-full bg-white text-wc-verde focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <X className="size-5" aria-hidden="true" />
        </button>
      </dialog>
    </>
  );
}
