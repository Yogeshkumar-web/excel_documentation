import type { ReactNode } from "react";

type CalloutType = "info" | "note" | "tip" | "warning";

const styles: Record<CalloutType, string> = {
  info: "border-blue-500 bg-blue-50 dark:bg-blue-950/60",
  note: "border-indigo-500 bg-indigo-50 dark:bg-indigo-950/60",
  tip: "border-green-500 bg-green-50 dark:bg-green-950/60",
  warning: "border-amber-500 bg-amber-50 dark:bg-amber-950/60",
};

const labels: Record<CalloutType, string> = {
  info: "ℹ️ Info",
  note: "📝 Note",
  tip: "💡 Tip",
  warning: "⚠️ Warning",
};

export default function Callout({
  type = "info",
  children,
}: {
  type?: CalloutType;
  children: ReactNode;
}) {
  const safeType: CalloutType = type in styles ? type : "info";
  return (
    <div className={`my-5 rounded-lg border-l-4 p-4 ${styles[safeType]}`}>
      <p className="mb-1 text-sm font-bold">{labels[safeType]}</p>
      <div className="text-sm [&>p:last-child]:mb-0 [&>p:first-child]:mt-0">
        {children}
      </div>
    </div>
  );
}
