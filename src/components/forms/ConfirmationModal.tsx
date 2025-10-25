import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { FormXData, FormXIData, FormXIIData } from "@/lib/validators";

interface ConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  onEdit: () => void;
  data: FormXData | FormXIData | FormXIIData | null;
  isSubmitting?: boolean;
}

export function ConfirmationModal({
  isOpen,
  onClose,
  onConfirm,
  onEdit,
  data,
  isSubmitting = false,
}: ConfirmationModalProps) {
  if (!data) return null;

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(date);
  };

  const renderField = (label: string, value: string | number | undefined) => {
    if (value === undefined || value === '') return null;
    return (
      <div className="flex justify-between py-2">
        <span className="font-medium">{label}:</span>
        <span>{value}</span>
      </div>
    );
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Confirm Registration Details</DialogTitle>
          <DialogDescription>
            Please review your information before submitting. You can edit the form if needed.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="border rounded-lg p-4 bg-gray-50">
            <h3 className="font-semibold mb-3">Personal Information</h3>
            {renderField("Student Name", data.studentName)}
            {renderField("Date of Birth", data.dob ? formatDate(data.dob) : undefined)}
            {renderField("Gender", data.gender)}
            {renderField("House Name/Flat Name", 'houseName' in data ? data.houseName : undefined)}
            {renderField("Place", data.place)}
          </div>

          <div className="border rounded-lg p-4 bg-gray-50">
            <h3 className="font-semibold mb-3">Academic Information</h3>
            {renderField("Secular Class", 'secularClass' in data ? data.secularClass : undefined)}
            {renderField("Total Marks (Half-Yearly)", 'totalMarksHalfYearly' in data ? data.totalMarksHalfYearly : undefined)}
            {'status' in data && renderField("Status", data.status)}
            {'regNoClassX' in data && renderField("Reg No of Class X", data.regNoClassX)}
            {'yearPassingClassX' in data && renderField("Year of Passing Class X", data.yearPassingClassX)}
            {'regNoClassXI' in data && renderField("Reg No of Class XI", data.regNoClassXI)}
            {'yearAppearingClassXI' in data && renderField("Year of Appearing Class XI", data.yearAppearingClassXI)}
          </div>

          <div className="border rounded-lg p-4 bg-gray-50">
            <h3 className="font-semibold mb-3">Previous Exam Information</h3>
            {renderField("Previous Exam Register Number", 'previousExamRegisterNumber' in data ? data.previousExamRegisterNumber : undefined)}
            {renderField("Previous Exam Year", 'previousExamYear' in data ? data.previousExamYear : undefined)}
          </div>

          <div className="border rounded-lg p-4 bg-gray-50">
            <h3 className="font-semibold mb-3">Contact Information</h3>
            {renderField("Email", data.email)}
            {renderField("Mobile Number", data.mobileNumber)}
          </div>
        </div>

        <DialogFooter className="flex gap-2">
          <Button variant="outline" onClick={onEdit} disabled={isSubmitting}>
            Edit Form
          </Button>
          <Button variant="outline" onClick={onClose} disabled={isSubmitting}>
            Cancel
          </Button>
          <Button onClick={onConfirm} disabled={isSubmitting}>
            {isSubmitting ? "Submitting..." : "Confirm & Submit"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}