import { useState, useEffect } from "react";
import { Outlet, useNavigate, Link } from "react-router-dom";
import { useHospital } from "@/context/HospitalContext";
import { Home, Calendar, User, LogOut, Menu, X } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import { Ambulance } from "lucide-react";

const DashboardLayout = () => {
  const { user, isAuthenticated, logout } = useHospital();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  // Check for authentication
  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/signin");
    }
  }, [isAuthenticated, navigate]);

  // Handle window resize for responsive layout
  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      if (mobile) {
        setIsSidebarOpen(false);
      } else {
        setIsSidebarOpen(true);
      }
    };

    window.addEventListener("resize", handleResize);
    handleResize(); // Initial check

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleLogout = () => {
    logout();
    toast({
      title: "Logged out successfully",
      description: "You have been logged out of your account",
    });
    navigate("/");
  };

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  if (!isAuthenticated) return null;

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside
        className={`${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        } fixed inset-y-0 left-0 z-50 w-64 transform bg-white shadow-lg transition-transform duration-300 ease-in-out md:relative md:translate-x-0`}
      >
        <div className="flex h-full flex-col">
          {/* Sidebar Header */}
          <div className="hospital-gradient flex items-center justify-between px-4 py-6">
            <h1 className="text-xl font-bold text-white">HealthNexus</h1>
            {isMobile && (
              <button onClick={toggleSidebar} className="text-white md:hidden">
                <X size={24} />
              </button>
            )}
          </div>

          {/* Sidebar Menu */}
          <nav className="mt-6 flex-1 space-y-1 px-2">
            <Link
              to="/dashboard"
              className="group flex items-center rounded-md px-4 py-3 text-gray-700 hover:bg-primary/10"
            >
              <Home className="mr-3 h-5 w-5" />
              <span>Dashboard</span>
            </Link>

            <Link
              to="/dashboard/specialist"
              className="group flex items-center rounded-md px-4 py-3 text-gray-700 hover:bg-primary/10"
            >
              <Ambulance className="mr-3 h-5 w-5" />
              <span>Specialist</span>
            </Link>

            <Link
              to="/dashboard/appointments"
              className="group flex items-center rounded-md px-4 py-3 text-gray-700 hover:bg-primary/10"
            >
              <Calendar className="mr-3 h-5 w-5" />
              <span>Appointments</span>
            </Link>
            <Link
              to="/dashboard/profile"
              className="group flex items-center rounded-md px-4 py-3 text-gray-700 hover:bg-primary/10"
            >
              <User className="mr-3 h-5 w-5" />
              <span>Profile</span>
            </Link>
          </nav>

          {/* Sidebar Footer */}
          <div className="m-2 border-t p-4">
            <button
              onClick={handleLogout}
              className="flex w-full items-center rounded-md px-4 py-3 text-gray-700 hover:bg-red-100 hover:text-red-500"
            >
              <LogOut className="mr-3 h-5 w-5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Top Navigation */}
        <header className="bg-white shadow">
          <div className="flex h-16 items-center justify-between px-4">
            <div className="flex items-center">
              <button
                onClick={toggleSidebar}
                className="mr-4 rounded-md p-2 text-gray-700 hover:bg-gray-100 md:hidden"
              >
                <Menu size={24} />
              </button>
              <h2 className="text-xl font-semibold">
                Welcome, {user?.name || "User"}
              </h2>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto p-6">
          <div className="container mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
