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

interface GraduateClassDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  value: string;
  onValueChange: (value: string) => void;
  onConfirm: () => void;
}

export function GraduateClassDialog({
  open,
  onOpenChange,
  value,
  onValueChange,
  onConfirm,
}: GraduateClassDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Graduate / End Class Year</DialogTitle>
          <p className="text-sm text-muted-foreground">
            This will rename the class to indicate it has graduated or the year
            has ended.
          </p>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label>Archive Name</Label>
            <Input
              value={value}
              onChange={(e) => onValueChange(e.target.value)}
              placeholder="e.g. BCA 2022-2025 Batch"
            />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button variant="destructive" onClick={onConfirm}>
            Confirm Graduation
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
