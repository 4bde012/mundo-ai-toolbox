import { cn } from "@/lib/cn";

export function StarMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" className={className}>
      <path d="M20 3V37M3 20H37M8 8L32 32M32 8L8 32" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="20" cy="20" r="4.5" fill="currentColor" />
    </svg>
  );
}

export function Brand({ inverse = false, className }: { inverse?: boolean; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <span className={cn(
        "grid h-10 w-10 shrink-0 place-items-center rounded-[12px] border",
        inverse ? "border-white/20 bg-white text-[#d8ff63]" : "border-ink bg-ink text-[#d8ff63]",
      )}>
        <StarMark className="h-6 w-6" />
      </span>
      <span className="leading-none">
        <span className={cn("block font-display text-[17px] font-bold tracking-[-0.045em]", inverse ? "text-white" : "text-ink")}>
          MUNDO AI
        </span>
        <span className={cn("mt-1.5 block font-mono text-[8px] font-bold tracking-[0.34em]", inverse ? "text-white/55" : "text-ink/55")}>
          TOOLBOX
        </span>
      </span>
    </span>
  );
}
