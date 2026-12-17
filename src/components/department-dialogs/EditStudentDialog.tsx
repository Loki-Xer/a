import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { StudentProfile } from "@/types/attendance";

interface EditStudentDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  student: StudentProfile | null;
  onStudentChange: (student: StudentProfile | null) => void;
  onConfirm: () => void;
}

export function EditStudentDialog({
  open,
  onOpenChange,
  student,
  onStudentChange,
  onConfirm,
}: EditStudentDialogProps) {
  return (
    <Dialog
      open={open}
      onOpenChange={(isOpen) => !isOpen && onStudentChange(null)}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit Student Details</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label>Name</Label>
            <Input
              value={student?.name || ""}
              onChange={(e) =>
                onStudentChange(
                  student ? { ...student, name: e.target.value } : null,
                )
              }
            />
          </div>
          <div className="space-y-2">
            <Label>Roll No</Label>
            <Input
              value={student?.rollNo || ""}
              onChange={(e) =>
                onStudentChange(
                  student ? { ...student, rollNo: e.target.value } : null,
                )
              }
            />
          </div>
          <div className="space-y-2">
            <Label>Email</Label>
            <Input
              value={student?.email || ""}
              onChange={(e) =>
                onStudentChange(
                  student ? { ...student, email: e.target.value } : null,
                )
              }
            />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onStudentChange(null)}>
            Cancel
          </Button>
          <Button onClick={onConfirm}>Save Changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
