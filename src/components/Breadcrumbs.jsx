import { ChevronRight } from "lucide-react";
import { getBreadcrumbs } from "@/lib/navigation";

export function Breadcrumbs({ pathname }) {
  const breadcrumbs = getBreadcrumbs(pathname);

  if (breadcrumbs.length <= 1) return null;

  return (
    <nav className="flex items-center space-x-1 text-sm text-muted-foreground">
      {breadcrumbs.map((crumb, index) => (
        <div key={crumb.href} className="flex items-center">
          {index > 0 && <ChevronRight className="h-4 w-4 mx-1" />}
          {index === breadcrumbs.length - 1 ? (
            <span className="font-medium text-foreground">{crumb.title}</span>
          ) : (
            <a
              href={crumb.href}
              className="hover:text-foreground transition-colors"
            >
              {crumb.title}
            </a>
          )}
        </div>
      ))}
    </nav>
  );
}
