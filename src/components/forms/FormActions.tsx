import { Button } from "@/components/ui/button";

interface FormActionsProps {
  onSubmit: () => void;
  onReset: () => void;
  isSubmitting?: boolean;
}

export function FormActions({ onSubmit, onReset, isSubmitting = false }: FormActionsProps) {
  return (
    <div className="flex gap-4 pt-6">
      <Button
        type="button"
        variant="outline"
        onClick={onReset}
        disabled={isSubmitting}
        className="flex-1"
      >
        Reset
      </Button>
      <Button
        type="button"
        onClick={onSubmit}
        disabled={isSubmitting}
        className="flex-1"
      >
        Submit
      </Button>
    </div>
  );
}