"use client";
import { Minus, Plus } from "lucide-react";

export function Qty({ value, onChange, label }: { value: number; onChange: (n: number) => void; label: string }) {
  return (
    <div role="group" aria-label={`Quantity for ${label}`} className="inline-flex items-center rounded-full border border-line bg-bg p-1">
      <button type="button" aria-label="Remove one" onClick={() => onChange(value - 1)} className="grid size-8 place-items-center rounded-full text-ink transition hover:bg-gold/20 active:scale-90">
        <Minus className="size-3.5" />
      </button>
      <span aria-live="polite" className="w-8 text-center text-sm font-bold tabular-nums">{value}</span>
      <button type="button" aria-label="Add one" onClick={() => onChange(value + 1)} className="grid size-8 place-items-center rounded-full text-ink transition hover:bg-gold/20 active:scale-90">
        <Plus className="size-3.5" />
      </button>
    </div>
  );
}
