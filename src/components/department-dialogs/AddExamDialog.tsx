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

interface AddExamDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  examName: string;
  examHall: string;
  examStart: string;
  examEnd: string;
  onExamNameChange: (value: string) => void;
  onExamHallChange: (value: string) => void;
  onExamStartChange: (value: string) => void;
  onExamEndChange: (value: string) => void;
  onConfirm: () => void;
}

export function AddExamDialog({
  open,
  onOpenChange,
  examName,
  examHall,
  examStart,
  examEnd,
  onExamNameChange,
  onExamHallChange,
  onExamStartChange,
  onExamEndChange,
  onConfirm,
}: AddExamDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Schedule New Exam</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="space-y-2">
            <Label>Exam Name</Label>
            <Input
              placeholder="e.g. Mid-term Mathematics"
              value={examName}
              onChange={(e) => onExamNameChange(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label>Building / Hall No.</Label>
            <Input
              placeholder="e.g. Block A - 301"
              value={examHall}
              onChange={(e) => onExamHallChange(e.target.value)}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Start Time</Label>
              <Input
                type="time"
                value={examStart}
                onChange={(e) => onExamStartChange(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>End Time</Label>
              <Input
                type="time"
                value={examEnd}
                onChange={(e) => onExamEndChange(e.target.value)}
              />
            </div>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={onConfirm}>Add Exam</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
