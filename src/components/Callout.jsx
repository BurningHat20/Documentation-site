import { AlertCircle, Info, AlertTriangle, CheckCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const icons = {
  note: Info,
  warning: AlertTriangle,
  danger: AlertCircle,
  success: CheckCircle,
};

export function Callout({ type = "note", children, title }) {
  const Icon = icons[type];

  return (
    <div className={cn("callout", `callout-${type}`)}>
      <Icon className="h-5 w-5 mt-0.5 flex-shrink-0" />
      <div className="flex-1">
        {title && <div className="font-semibold mb-1">{title}</div>}
        <div className="text-sm">{children}</div>
      </div>
    </div>
  );
}
