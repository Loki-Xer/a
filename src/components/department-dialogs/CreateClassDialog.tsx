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

interface CreateClassDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  department: string;
  className: string;
  semester: string;
  onClassNameChange: (value: string) => void;
  onSemesterChange: (value: string) => void;
  onConfirm: () => void;
}

export function CreateClassDialog({
  open,
  onOpenChange,
  department,
  className,
  semester,
  onClassNameChange,
  onSemesterChange,
  onConfirm,
}: CreateClassDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create Class in {department}</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label>Class Name</Label>
            <Input
              value={className}
              onChange={(e) => onClassNameChange(e.target.value)}
              placeholder="e.g. BCA S5"
            />
          </div>
          <div className="space-y-2">
            <Label>Semester</Label>
            <Input
              value={semester}
              onChange={(e) => onSemesterChange(e.target.value)}
              placeholder="e.g. Semester 5"
            />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={onConfirm} disabled={!className.trim()}>
            Create Class
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
