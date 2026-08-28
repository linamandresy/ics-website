import { cx } from "@/lib/utils";

export function NodeDivider({ className, tone = "light" }: { className?: string; tone?: "light" | "dark" }) {
  const line = tone === "dark" ? "bg-white/15" : "bg-ics-line";
  const node = tone === "dark" ? "border-ics-green-bright bg-ics-black" : "border-ics-green bg-ics-paper";

  return (
    <div className={cx("flex items-center gap-3", className)} aria-hidden>
      <span className={cx("h-px flex-1", line)} />
      <span className={cx("h-2 w-2 rounded-full border-2", node)} />
      <span className={cx("h-px flex-1", line)} />
    </div>
  );
}
