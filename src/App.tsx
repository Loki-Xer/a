import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import { SEO } from "@/components/SEO";
import LoginPage from "@/pages/LoginPage";
import HomePage from "@/pages/HomePage";
import DepartmentsPage from "@/pages/DepartmentsPage";
import NotFound from "./pages/NotFound";
import { Navbar } from "@/components/Navbar";
import TimetablePage from "@/pages/TimetablePage";
import UsersPage from "@/pages/UsersPage";
import ClassesPage from "@/pages/ClassesPage";
import { BottomNav } from "@/components/BottomNav";
import ProfilePage from "@/pages/ProfilePage";

const queryClient = new QueryClient();

function AppRoutes() {
  const { user } = useAuth();

  if (!user) return <LoginPage />;

  return (
    <>
      <Navbar />
      <BottomNav />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/departments" element={<DepartmentsPage />} />
        <Route path="/users" element={<UsersPage />} />
        <Route path="/classes" element={<ClassesPage />} />
        <Route path="/timetable" element={<TimetablePage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <SEO />
        <Toaster />
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
