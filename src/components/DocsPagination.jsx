import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getNavigationContext } from "@/lib/navigation";

export function DocsPagination({ pathname }) {
  const { prev, next } = getNavigationContext(pathname);

  if (!prev && !next) return null;

  return (
    <div className="flex items-center justify-between border-t pt-6 mt-12">
      {prev ? (
        <Button variant="outline" asChild>
          <a href={prev.href}>
            <ChevronLeft className="mr-2 h-4 w-4" />
            <div className="flex flex-col items-start">
              <span className="text-xs text-muted-foreground">Previous</span>
              <span className="font-medium">{prev.title}</span>
            </div>
          </a>
        </Button>
      ) : (
        <div />
      )}

      {next && (
        <Button variant="outline" asChild>
          <a href={next.href} className="ml-auto">
            <div className="flex flex-col items-end">
              <span className="text-xs text-muted-foreground">Next</span>
              <span className="font-medium">{next.title}</span>
            </div>
            <ChevronRight className="ml-2 h-4 w-4" />
          </a>
        </Button>
      )}
    </div>
  );
}
