import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export function BackToHomeButton() {
  return (
    <Link href="/">
      <Button variant="ghost" className="flex items-center gap-2">
        <ArrowLeft className="h-4 w-4" />
        Back to Home
      </Button>
    </Link>
  );
}