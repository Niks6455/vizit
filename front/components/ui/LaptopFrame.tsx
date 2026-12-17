import clsx from "clsx";
import type { ReactNode } from "react";

/**
 * Lightweight CSS laptop shell for project screenshots.
 * Keeps real UI sharp (unlike AI re-renders) and unifies card visuals.
 */
export function LaptopFrame({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={clsx("relative mx-auto w-full max-w-full", className)}>
      <div
        className="origin-bottom [transform:perspective(1200px)_rotateX(6deg)]"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Lid / screen bezel */}
        <div className="overflow-hidden rounded-t-[0.65rem] rounded-b-[0.35rem] border border-border bg-[#1a1917] p-[0.35rem] shadow-[0_20px_50px_rgb(0_0_0/0.45)] md:p-1.5">
          {/* Camera notch */}
          <div
            aria-hidden
            className="mx-auto mb-1 h-1 w-1 rounded-full bg-[#3a3834] md:mb-1.5"
          />
          <div className="relative aspect-[16/10] overflow-hidden rounded-[0.25rem] bg-base">
            {children}
          </div>
        </div>

        {/* Hinge */}
        <div
          aria-hidden
          className="mx-auto h-1.5 w-[102%] -translate-x-[1%] rounded-b-sm bg-gradient-to-b from-[#2a2824] to-[#141311]"
        />

        {/* Base deck */}
        <div
          aria-hidden
          className="mx-auto h-2 w-[108%] -translate-x-[3.7%] rounded-b-xl bg-gradient-to-b from-[#1c1b18] to-[#0e0d0b] shadow-[0_8px_24px_rgb(0_0_0/0.5)]"
        />
        <div
          aria-hidden
          className="mx-auto h-0.5 w-[28%] rounded-b-full bg-[#2a2824]"
        />
      </div>
    </div>
  );
}
