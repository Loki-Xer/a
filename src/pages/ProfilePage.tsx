import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import {
  Card,
  CardContent,
  CardHeader,
} from "@/components/ui/card";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

import {
  LogOut,
  User,
  Mail,
  Shield,
  Camera,
  Edit2,
  Save,
  X,
  KeyRound,
  Settings2,
} from "lucide-react";

import { toast } from "sonner";

export default function ProfilePage() {
  const { user, logout } = useAuth();

  const navigate = useNavigate();

  const [isEditing, setIsEditing] = useState(false);

  const [showOtpDialog, setShowOtpDialog] = useState(false);

  const [otp, setOtp] = useState("");

  const [tempEmail, setTempEmail] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    image: "https://github.com/Loki-Xer.png",
  });

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || "",
        email: user.email || "",
        image: "https://github.com/Loki-Xer.png",
      });
    }
  }, [user]);

  const handleLogout = () => {
    logout();

    navigate("/");

    toast.success("Logged out successfully");
  };

  const handleSave = () => {
    if (formData.email !== user?.email) {
      setTempEmail(formData.email);

      setShowOtpDialog(true);

      toast.info("A verification code has been sent to your new email");

      return;
    }

    toast.success("Profile updated successfully");

    setIsEditing(false);
  };

  const verifyOtp = () => {
    if (otp === "123456") {
      setFormData((prev) => ({
        ...prev,
        email: tempEmail,
      }));

      toast.success("Email verified and updated");

      setShowOtpDialog(false);

      setIsEditing(false);

      setOtp("");

      return;
    }

    toast.error("Invalid OTP");
  };

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="mx-auto max-w-5xl px-4 py-6 pb-28 md:pb-6">
        {/* PROFILE HEADER */}
        <div className="relative mb-6 overflow-hidden rounded-3xl border border-border/50 bg-card p-6 shadow-sm md:p-8">
          <div className="absolute right-0 top-0 -mr-16 -mt-16 h-64 w-64 rounded-full bg-primary/5 blur-3xl" />

          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            {/* LEFT SIDE */}
            <div className="flex flex-col items-center gap-5 md:flex-row md:items-center">
              {/* AVATAR */}
              <div className="group relative shrink-0">
                <Avatar className="h-28 w-28 border-4 border-background shadow-2xl ring-1 ring-border transition-transform duration-300 group-hover:scale-105 md:h-32 md:w-32">
                  <AvatarImage src={formData.image} alt={formData.name} />

                  <AvatarFallback className="bg-primary/5 text-3xl font-bold text-primary">
                    {formData.name?.charAt(0) || (
                      <User className="h-10 w-10" />
                    )}
                  </AvatarFallback>
                </Avatar>

                {isEditing && (
                  <Button
                    size="icon"
                    variant="secondary"
                    className="absolute bottom-1 right-1 h-9 w-9 rounded-full border border-border shadow-xl transition-transform hover:scale-110"
                    onClick={() => {
                      const newUrl = prompt(
                        "Enter new image URL",
                        formData.image,
                      );

                      if (newUrl) {
                        setFormData({
                          ...formData,
                          image: newUrl,
                        });

                        toast.success("Avatar URL updated");
                      }
                    }}
                  >
                    <Camera className="h-4 w-4" />
                  </Button>
                )}
              </div>

              {/* PROFILE INFO */}
              <div className="space-y-2 text-center md:text-left">
                <div className="flex flex-wrap items-center justify-center gap-3 md:justify-start">
                  <h1 className="text-3xl font-bold tracking-tight text-foreground">
                    {formData.name || "Set your name"}
                  </h1>

                  <Badge
                    variant="secondary"
                    className="whitespace-nowrap border-none bg-primary/10 px-3 py-1 capitalize text-primary hover:bg-primary/15"
                  >
                    {user?.role?.replace("_", " ")}
                  </Badge>
                </div>

                <p className="flex items-center justify-center gap-1.5 text-muted-foreground md:justify-start">
                  <Mail className="h-3.5 w-3.5 shrink-0" />

                  {formData.email}
                </p>
              </div>
            </div>

            {/* ACTION BUTTONS */}
            <div className="flex w-full flex-wrap items-center justify-center gap-2 md:w-auto md:justify-start lg:justify-end">
              {!isEditing ? (
                <Button
                  size="sm"
                  className="h-10 gap-2 rounded-xl px-5 shadow-lg shadow-primary/20"
                  onClick={() => setIsEditing(true)}
                >
                  <Edit2 className="h-4 w-4" />
                  Edit Profile
                </Button>
              ) : (
                <>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-10 rounded-xl px-4"
                    onClick={() => {
                      setIsEditing(false);

                      setFormData({
                        name: user?.name || "",
                        email: user?.email || "",
                        image: "https://github.com/Loki-Xer.png",
                      });
                    }}
                  >
                    <X className="mr-1 h-4 w-4" />
                    Cancel
                  </Button>

                  <Button
                    size="sm"
                    className="h-10 gap-2 rounded-xl px-5 shadow-lg shadow-primary/20"
                    onClick={handleSave}
                  >
                    <Save className="h-4 w-4" />
                    Save Changes
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>

        {/* EDIT MODE */}
        {isEditing ? (
          <Card className="overflow-hidden border-border/50 shadow-md transition-all hover:shadow-lg">
            <CardHeader className="border-b bg-muted/30 py-4">
              <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                <Settings2 className="h-4 w-4" />
                Edit Account Details
              </div>
            </CardHeader>

            <CardContent className="space-y-8 p-6 md:p-8">
              {/* NAME */}
              <div className="grid gap-3 md:grid-cols-3 md:items-center">
                <Label className="text-sm font-semibold text-foreground/70 md:text-right md:pr-4">
                  Full Name
                </Label>

                <div className="md:col-span-2">
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground/60" />

                    <Input
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          name: e.target.value,
                        })
                      }
                      className="h-11 bg-background pl-10 shadow-sm"
                    />
                  </div>
                </div>
              </div>

              {/* EMAIL */}
              <div className="grid gap-3 md:grid-cols-3 md:items-center">
                <Label className="text-sm font-semibold text-foreground/70 md:text-right md:pr-4">
                  Email Address
                </Label>

                <div className="space-y-2 md:col-span-2">
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground/60" />

                    <Input
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          email: e.target.value,
                        })
                      }
                      className="h-11 bg-background pl-10 shadow-sm"
                    />
                  </div>

                  {formData.email !== user?.email && (
                    <div className="flex items-center gap-2 rounded-lg border border-amber-100 bg-amber-50 px-3 py-1.5">
                      <KeyRound className="h-3.5 w-3.5 text-amber-600" />

                      <span className="text-[11px] font-medium text-amber-700">
                        Verification required for email update
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* ROLE */}
              <div className="grid gap-3 md:grid-cols-3 md:items-center">
                <Label className="text-sm font-semibold text-foreground/70 md:text-right md:pr-4">
                  Account Role
                </Label>

                <div className="md:col-span-2">
                  <div className="relative">
                    <Shield className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground/40" />

                    <Input
                      disabled
                      value={
                        user?.role?.replace("_", " ").toUpperCase() || ""
                      }
                      className="h-11 cursor-not-allowed border-transparent bg-muted/40 pl-10 italic text-muted-foreground/80"
                    />
                  </div>

                  <p className="mt-2 flex items-center gap-1.5 text-[10px] text-muted-foreground/60">
                    <Settings2 className="h-3 w-3" />
                    Managed by institutional administrator
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="flex justify-center mt-6">
            <Button
              variant="outline"
              className="gap-2 rounded-xl border-destructive/20 px-6 text-destructive hover:bg-destructive hover:text-destructive-foreground"
              onClick={handleLogout}
            >
              <LogOut className="h-4 w-4" />
              Sign Out
            </Button>
          </div>
        )}

        <p className="mt-5 text-center text-[11px] text-muted-foreground">
          AttendPro Student Information System • Version 1.2.0
        </p>
      </div>

      {/* OTP DIALOG */}
      <Dialog open={showOtpDialog} onOpenChange={setShowOtpDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-xl">
              <KeyRound className="h-5 w-5 text-primary" />
              Confirm Email Change
            </DialogTitle>

            <DialogDescription>
              We've sent a 6-digit code to{" "}
              <span className="font-semibold text-foreground">
                {formData.email}
              </span>
            </DialogDescription>
          </DialogHeader>

          <div className="py-4">
            <div className="space-y-2">
              <Label htmlFor="otp">Verification Code</Label>

              <Input
                id="otp"
                placeholder="Enter 6-digit code"
                maxLength={6}
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                className="h-12 text-center font-mono text-xl tracking-[0.5em]"
              />

              <div className="mt-4 rounded-lg bg-muted p-3 text-center">
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                  Development Mode
                </p>

                <p className="text-sm font-mono font-bold text-primary">
                  123456
                </p>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="ghost"
              onClick={() => setShowOtpDialog(false)}
              className="rounded-xl"
            >
              Cancel
            </Button>

            <Button onClick={verifyOtp} className="rounded-xl px-6">
              Confirm Change
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}