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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Teacher, DepartmentStats } from "@/types/attendance";

interface AddTeacherToClassDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  className: string;
  departments: DepartmentStats[];
  teachers: Teacher[];
  classTeacherIds: string[];
  selectedDept: string;
  selectedTeacher: string;
  subjects: string;
  onDeptChange: (value: string) => void;
  onTeacherChange: (value: string) => void;
  onSubjectsChange: (value: string) => void;
  onConfirm: () => void;
}

export function AddTeacherToClassDialog({
  open,
  onOpenChange,
  className,
  departments,
  teachers,
  classTeacherIds,
  selectedDept,
  selectedTeacher,
  subjects,
  onDeptChange,
  onTeacherChange,
  onSubjectsChange,
  onConfirm,
}: AddTeacherToClassDialogProps) {
  const availableTeachers = teachers.filter(
    (t) => t.department === selectedDept && !classTeacherIds.includes(t.id),
  );

  return (
    <Dialog
      open={open}
      onOpenChange={(isOpen) => {
        onOpenChange(isOpen);
        if (!isOpen) {
          onDeptChange("");
          onTeacherChange("");
          onSubjectsChange("");
        }
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add Teacher to {className}</DialogTitle>
        </DialogHeader>
        <p className="text-sm text-muted-foreground">
          Select a department first, then choose a teacher.
        </p>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label>Select Department</Label>
            <Select
              value={selectedDept}
              onValueChange={(val) => {
                onDeptChange(val);
                onTeacherChange("");
              }}
            >
              <SelectTrigger>
                <SelectValue placeholder="Choose a department" />
              </SelectTrigger>
              <SelectContent>
                {departments.map((d) => (
                  <SelectItem key={d.name} value={d.name}>
                    {d.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {selectedDept && (
            <div className="space-y-2 animate-in fade-in slide-in-from-top-2">
              <Label>Select Teacher</Label>
              <Select value={selectedTeacher} onValueChange={onTeacherChange}>
                <SelectTrigger>
                  <SelectValue placeholder="Choose a teacher" />
                </SelectTrigger>
                <SelectContent>
                  {availableTeachers.length > 0 ? (
                    availableTeachers.map((t) => (
                      <SelectItem key={t.id} value={t.id}>
                        {t.name} ({t.subjects.join(", ")})
                      </SelectItem>
                    ))
                  ) : (
                    <SelectItem value="none" disabled>
                      No available teachers
                    </SelectItem>
                  )}
                </SelectContent>
              </Select>
            </div>
          )}

          {selectedTeacher && (
            <div className="space-y-2 animate-in fade-in slide-in-from-top-2">
              <Label>Subjects for this Class (comma-separated)</Label>
              <Input
                value={subjects}
                onChange={(e) => onSubjectsChange(e.target.value)}
                placeholder="e.g. Advanced Java, Project Management"
              />
              <p className="text-xs text-muted-foreground">
                Overrides general subjects for this class only.
              </p>
            </div>
          )}
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={onConfirm} disabled={!selectedTeacher}>
            Add
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
