import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function UsersPage() {
  const navigate = useNavigate();

  return (
    <div className="page-container">
      <div className="page-header">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate(-1)}
          className="gap-2 mb-2"
        >
          <ArrowLeft className="h-4 w-4" /> Back
        </Button>
        <h1 className="text-2xl font-bold text-foreground">Users Management</h1>
        <p className="text-muted-foreground">
          Manage Students and Faculty profiles within the system.
        </p>
      </div>
      <div className="stat-card p-6 text-center text-muted-foreground">
        <p>User management features will be implemented here.</p>
      </div>
    </div>
  );
}
