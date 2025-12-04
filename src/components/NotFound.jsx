import { Button } from "@/components/ui/button";
import { FileQuestion } from "lucide-react";

export function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] py-12 text-center">
      <div className="mb-6">
        <FileQuestion className="h-16 w-16 text-muted-foreground mx-auto" />
      </div>
      <h1 className="text-4xl font-bold tracking-tight mb-2">404</h1>
      <h2 className="text-xl font-semibold text-muted-foreground mb-4">
        Page Not Found
      </h2>
      <p className="text-sm text-muted-foreground mb-8 max-w-md">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Button asChild>
        <a href="/">Return to Home</a>
      </Button>
    </div>
  );
}
