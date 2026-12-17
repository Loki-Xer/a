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
import type { StudentProfile } from "@/types/attendance";

interface AddStudentDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  className: string;
  existingStudentIds: string[];
  students: StudentProfile[];
  selectedStudentId: string;
  name: string;
  rollNo: string;
  email: string;
  selectedDept: string;
  onSelectedStudentIdChange: (value: string) => void;
  onNameChange: (value: string) => void;
  onRollNoChange: (value: string) => void;
  onEmailChange: (value: string) => void;
  onDeptChange: (value: string) => void;
  onConfirm: () => void;
}

export function AddStudentDialog({
  open,
  onOpenChange,
  className,
  existingStudentIds,
  students,
  selectedStudentId,
  name,
  rollNo,
  email,
  selectedDept,
  onSelectedStudentIdChange,
  onNameChange,
  onRollNoChange,
  onEmailChange,
  onDeptChange,
  onConfirm,
}: AddStudentDialogProps) {
  // Filter students not already in this class
  const availableStudents = students.filter(
    (s) => !existingStudentIds.includes(s.id),
  );

  // Group available students by department
  const departments = [...new Set(availableStudents.map((s) => s.department))];

  const filteredByDept = selectedDept
    ? availableStudents.filter((s) => s.department === selectedDept)
    : availableStudents;

  // Check if we have data to submit
  const canSubmit = selectedStudentId || (name && rollNo);

  const handleSubmit = () => {
    if (canSubmit) {
      onConfirm();
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add Student to {className}</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label>Select Existing Student</Label>
            <Select
              value={selectedStudentId}
              onValueChange={(val) => {
                const student = availableStudents.find((s) => s.id === val);
                if (student) {
                  onSelectedStudentIdChange(student.id);
                  onNameChange(student.name);
                  onRollNoChange(student.rollNo);
                  onEmailChange(student.email);
                  onDeptChange(student.department);
                }
              }}
            >
              <SelectTrigger>
                <SelectValue placeholder="Choose a student to add" />
              </SelectTrigger>
              <SelectContent>
                {availableStudents.length > 0 ? (
                  availableStudents.map((s) => (
                    <SelectItem key={s.id} value={s.id}>
                      {s.name} ({s.rollNo}) - {s.department}
                    </SelectItem>
                  ))
                ) : (
                  <SelectItem value="none" disabled>
                    No available students
                  </SelectItem>
                )}
              </SelectContent>
            </Select>
          </div>

          <div className="relative flex items-center justify-center">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            <span className="relative z-10 bg-background px-2 text-xs text-muted-foreground">
              Or create new student
            </span>
          </div>

          <div className="space-y-2">
            <Label>Student Name</Label>
            <Input
              value={name}
              onChange={(e) => {
                onNameChange(e.target.value);
                // Clear selected student when typing new name
                if (e.target.value) {
                  onSelectedStudentIdChange("");
                }
              }}
              placeholder="Full name"
            />
          </div>

          <div className="space-y-2">
            <Label>Roll Number</Label>
            <Input
              value={rollNo}
              onChange={(e) => {
                onRollNoChange(e.target.value);
                // Clear selected student when typing new roll number
                if (e.target.value) {
                  onSelectedStudentIdChange("");
                }
              }}
              placeholder="e.g., BCA401"
            />
          </div>

          <div className="space-y-2">
            <Label>Email (optional)</Label>
            <Input
              type="email"
              value={email}
              onChange={(e) => onEmailChange(e.target.value)}
              placeholder="student@college.edu"
            />
          </div>

          <div className="space-y-2">
            <Label>Department</Label>
            <Select value={selectedDept} onValueChange={onDeptChange}>
              <SelectTrigger>
                <SelectValue placeholder="Select department" />
              </SelectTrigger>
              <SelectContent>
                {departments.map((dept) => (
                  <SelectItem key={dept} value={dept}>
                    {dept}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} disabled={!canSubmit}>
            Add Student
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
