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
import type { Teacher } from "@/types/attendance";

interface EditTeacherDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  teacher: Teacher | null;
  onTeacherChange: (teacher: Teacher | null) => void;
  onConfirm: () => void;
}

export function EditTeacherDialog({
  open,
  onOpenChange,
  teacher,
  onTeacherChange,
  onConfirm,
}: EditTeacherDialogProps) {
  return (
    <Dialog
      open={open}
      onOpenChange={(isOpen) => !isOpen && onTeacherChange(null)}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit Teacher Details</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label>Name</Label>
            <Input
              value={teacher?.name || ""}
              onChange={(e) =>
                onTeacherChange(
                  teacher ? { ...teacher, name: e.target.value } : null,
                )
              }
            />
          </div>
          <div className="space-y-2">
            <Label>Email</Label>
            <Input
              value={teacher?.email || ""}
              onChange={(e) =>
                onTeacherChange(
                  teacher ? { ...teacher, email: e.target.value } : null,
                )
              }
            />
          </div>
          <div className="space-y-2">
            <Label>Subjects (comma separated)</Label>
            <Input
              value={teacher?.subjects.join(", ") || ""}
              onChange={(e) =>
                onTeacherChange(
                  teacher
                    ? {
                        ...teacher,
                        subjects: e.target.value
                          .split(",")
                          .map((s) => s.trim())
                          .filter(Boolean),
                      }
                    : null,
                )
              }
            />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onTeacherChange(null)}>
            Cancel
          </Button>
          <Button onClick={onConfirm}>Save Changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
