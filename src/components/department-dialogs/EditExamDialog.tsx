import { Clock } from "lucide-react";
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

interface Exam {
  id: string;
  name: string;
  hall: string;
  startTime: string;
  endTime: string;
}

interface EditExamDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  exam: Exam | null;
  onExamChange: (exam: Exam | null) => void;
  onDelete: () => void;
  onConfirm: () => void;
}

export function EditExamDialog({
  open,
  onOpenChange,
  exam,
  onExamChange,
  onDelete,
  onConfirm,
}: EditExamDialogProps) {
  return (
    <Dialog
      open={open}
      onOpenChange={(isOpen) => !isOpen && onExamChange(null)}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit Exam Details</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="space-y-2">
            <Label>Exam Name</Label>
            <Input
              value={exam?.name || ""}
              onChange={(e) =>
                onExamChange(exam ? { ...exam, name: e.target.value } : null)
              }
            />
          </div>
          <div className="space-y-2">
            <Label>Building / Hall No</Label>
            <Input
              value={exam?.hall || ""}
              onChange={(e) =>
                onExamChange(exam ? { ...exam, hall: e.target.value } : null)
              }
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Start Time</Label>
              <div className="relative">
                <Clock className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground pointer-events-none" />
                <Input
                  type="time"
                  className="pl-9"
                  value={exam?.startTime || ""}
                  onChange={(e) =>
                    onExamChange(
                      exam ? { ...exam, startTime: e.target.value } : null,
                    )
                  }
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label>End Time</Label>
              <div className="relative">
                <Clock className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground pointer-events-none" />
                <Input
                  type="time"
                  className="pl-9"
                  value={exam?.endTime || ""}
                  onChange={(e) =>
                    onExamChange(
                      exam ? { ...exam, endTime: e.target.value } : null,
                    )
                  }
                />
              </div>
            </div>
          </div>
        </div>
        <DialogFooter className="gap-2 sm:gap-0">
          <Button variant="destructive" onClick={onDelete}>
            Delete Exam
          </Button>
          <Button onClick={onConfirm}>Save Changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
