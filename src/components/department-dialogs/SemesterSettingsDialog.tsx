import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { format } from "date-fns";
import type { DateRange } from "react-day-picker";

interface SemesterSettingsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  semesterName: string;
  dateRange: DateRange | undefined;
  onSemesterNameChange: (value: string) => void;
  onDateRangeChange: (range: DateRange | undefined) => void;
  onConfirm: () => void;
}

export function SemesterSettingsDialog({
  open,
  onOpenChange,
  semesterName,
  dateRange,
  onSemesterNameChange,
  onDateRangeChange,
  onConfirm,
}: SemesterSettingsDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="flex flex-col max-h-[90dvh] w-full max-w-2xl p-0 gap-0">
        {/* Header */}
        <DialogHeader className="px-6 pt-6 pb-2 shrink-0">
          <DialogTitle>Semester Settings</DialogTitle>
          <p className="text-sm text-muted-foreground">
            Configure semester details and duration.
          </p>
        </DialogHeader>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {/* Semester Name */}
          <div className="space-y-2">
            <Label>Semester Name</Label>
            <Input
              value={semesterName}
              onChange={(e) => onSemesterNameChange(e.target.value)}
              placeholder="e.g. Semester 4"
            />
          </div>

          {/* Date range display */}
          <div className="space-y-2">
            <Label>Duration</Label>
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-md border bg-muted/30 p-2 text-center">
                <p className="text-xs text-muted-foreground mb-0.5">Start Date</p>
                <p className="text-sm font-medium">
                  {dateRange?.from
                    ? format(dateRange.from, "MMM d, yyyy")
                    : "Select date"}
                </p>
              </div>
              <div className="rounded-md border bg-muted/30 p-2 text-center">
                <p className="text-xs text-muted-foreground mb-0.5">End Date</p>
                <p className="text-sm font-medium">
                  {dateRange?.to
                    ? format(dateRange.to, "MMM d, yyyy")
                    : "Select date"}
                </p>
              </div>
            </div>
          </div>

          {/* Calendar */}
          <div className="rounded-md border overflow-x-auto">
            <Calendar
              mode="range"
              selected={dateRange}
              onSelect={onDateRangeChange}
              numberOfMonths={2}
              className="w-full"
            />
          </div>
        </div>

        {/* Sticky footer */}
        <DialogFooter className="px-6 py-4 border-t shrink-0">
          <Button variant="ghost" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={onConfirm}>Save Settings</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
