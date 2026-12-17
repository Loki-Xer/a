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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Teacher } from "@/types/attendance";

interface EditSlotDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  editingSlot: { day: string; period: number } | null;
  slotSubject: string;
  slotTeacher: string;
  slotRoom: string;
  slotStartTime: string;
  slotEndTime: string;
  teachers: Teacher[];
  teacherSubjects: string[];
  onSubjectChange: (value: string) => void;
  onTeacherChange: (value: string) => void;
  onRoomChange: (value: string) => void;
  onStartTimeChange: (value: string) => void;
  onEndTimeChange: (value: string) => void;
  onMarkAsFree: () => void;
  onSaveForDay: () => void;
  onSaveForSemester: () => void;
}

export function EditSlotDialog({
  open,
  onOpenChange,
  editingSlot,
  slotSubject,
  slotTeacher,
  slotRoom,
  slotStartTime,
  slotEndTime,
  teachers,
  teacherSubjects,
  onSubjectChange,
  onTeacherChange,
  onRoomChange,
  onStartTimeChange,
  onEndTimeChange,
  onMarkAsFree,
  onSaveForDay,
  onSaveForSemester,
}: EditSlotDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px] w-[calc(100%-2rem)] max-w-[calc(100%-2rem)] overflow-hidden">
        <DialogHeader className="pr-8">
          <DialogTitle className="text-base">
            Edit Slot: {editingSlot?.day} - Period {editingSlot?.period}
          </DialogTitle>
        </DialogHeader>
        <div className="grid gap-3 py-2 overflow-y-auto max-h-[60vh]">
          <div className="grid gap-1.5">
            <Label className="text-sm">Teacher</Label>
            <Select value={slotTeacher} onValueChange={onTeacherChange}>
              <SelectTrigger className="w-full text-sm">
                <SelectValue placeholder="Select Teacher" />
              </SelectTrigger>
              <SelectContent className="max-h-[200px]">
                {teachers.map((t) => (
                  <SelectItem key={t.id} value={t.id} className="text-sm">
                    {t.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-1.5">
            <Label className="text-sm">Subject</Label>
            {teacherSubjects.length > 1 ? (
              <Select value={slotSubject} onValueChange={onSubjectChange}>
                <SelectTrigger className="w-full text-sm">
                  <SelectValue placeholder="Select a subject" />
                </SelectTrigger>
                <SelectContent className="max-h-[200px]">
                  {teacherSubjects.map((sub) => (
                    <SelectItem key={sub} value={sub} className="text-sm">
                      {sub}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            ) : (
              <Input
                value={slotSubject}
                onChange={(e) => onSubjectChange(e.target.value)}
                placeholder="Subject Name"
                disabled={teacherSubjects.length === 1 && !!slotTeacher}
                className="w-full text-sm h-9"
              />
            )}
          </div>
          <div className="grid gap-1.5">
            <Label className="text-sm">Room</Label>
            <Input
              value={slotRoom}
              onChange={(e) => onRoomChange(e.target.value)}
              placeholder="Room No."
              className="w-full text-sm h-9"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="grid gap-1.5">
              <Label className="text-sm">Start Time</Label>
              <div className="relative">
                <Clock className="absolute left-2 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground pointer-events-none" />
                <Input
                  type="time"
                  className="pl-8 w-full text-sm h-9"
                  value={slotStartTime}
                  onChange={(e) => onStartTimeChange(e.target.value)}
                />
              </div>
            </div>
            <div className="grid gap-1.5">
              <Label className="text-sm">End Time</Label>
              <div className="relative">
                <Clock className="absolute left-2 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground pointer-events-none" />
                <Input
                  type="time"
                  className="pl-8 w-full text-sm h-9"
                  value={slotEndTime}
                  onChange={(e) => onEndTimeChange(e.target.value)}
                />
              </div>
            </div>
          </div>
        </div>
        <DialogFooter className="flex flex-col-reverse sm:flex-row gap-2 sm:justify-between mt-2">
          <Button
            type="button"
            variant="destructive"
            onClick={onMarkAsFree}
            size="sm"
            className="w-full sm:w-auto"
          >
            Mark as Free
          </Button>
          <div className="flex gap-2 w-full sm:w-auto">
            <Button
              variant="outline"
              onClick={() => onOpenChange(false)}
              size="sm"
              className="flex-1 sm:flex-initial"
            >
              Cancel
            </Button>
            <Button
              onClick={onSaveForDay}
              variant="secondary"
              size="sm"
              className="flex-1 sm:flex-initial"
            >
              Today
            </Button>
            <Button
              onClick={onSaveForSemester}
              size="sm"
              className="flex-1 sm:flex-initial"
            >
              Semester
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
