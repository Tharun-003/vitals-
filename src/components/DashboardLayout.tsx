import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import {
    Activity,
    LayoutDashboard,
    Search,
    Menu,
    X,
    ChevronRight,
    Calendar,
    FileText,
    User,
    Brain,
    Building2,
    Pill
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { cn } from "@/lib/utils";
import AIChatbot from "./AIChatbot";

interface DashboardLayoutProps {
    children: React.ReactNode;
}

const DashboardLayout = ({ children }: DashboardLayoutProps) => {
    const { role } = useAuth();
    const location = useLocation();
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    const receptionistNavItems = [
        { label: "Priority Assessment", path: "/receptionist/priority-result", icon: Activity },
        { label: "Classification View", path: "/receptionist/classification", icon: LayoutDashboard }
    ];

    const patientNavItems = [
        { label: "Profile", path: "/patient/profile", icon: User },
        { label: "Risk Analysis", path: "/patient/risk", icon: Brain },
        { label: "Departments", path: "/patient/department", icon: Building2 },
        { label: "Medicines", path: "/patient/medicines", icon: Pill },
        { label: "Symptoms Log", path: "/patient/symptoms", icon: Activity },
        { label: "Appointments", path: "/patient/appointments", icon: Calendar },
        { label: "Documents", path: "/patient/documents", icon: FileText },
        { label: "Weekly Review", path: "/patient/weekly-review", icon: Calendar }
    ];

    const navItems = role === 'receptionist' ? receptionistNavItems : patientNavItems;

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 font-sans selection:bg-blue-100 dark:selection:bg-blue-900">
            {/* Sidebar */}
            <aside
                className={cn(
                    "fixed left-0 top-0 z-40 h-screen w-72 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-r border-slate-200/50 dark:border-slate-800/50 transition-transform duration-300 ease-in-out lg:translate-x-0 shadow-2xl shadow-slate-200/20 dark:shadow-none",
                    !isSidebarOpen && "-translate-x-full"
                )}
            >
                <div className="flex h-24 items-center px-8 border-b border-dashed border-slate-200 dark:border-slate-800">
                    <Link to="/" className="flex items-center gap-3 group">
                        <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/30 group-hover:shadow-blue-500/40 transition-all duration-300 group-hover:scale-105 group-hover:rotate-3">
                            <Activity className="h-6 w-6" />
                            <div className="absolute inset-0 rounded-xl bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:to-slate-300">
                                VITALS
                            </span>
                            <span className="text-[10px] font-semibold text-slate-400 tracking-widest uppercase">Health Workspace</span>
                        </div>
                    </Link>
                </div>

                <div className="flex flex-col gap-2 p-6 overflow-y-auto h-[calc(100vh-6rem)]">
                    <p className="mb-2 px-4 text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">Main Menu</p>
                    {navItems.map((item) => {
                        const isActive = location.pathname === item.path;
                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={cn(
                                    "relative group flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm font-medium transition-all duration-300 overflow-hidden",
                                    isActive
                                        ? "bg-blue-50 text-blue-700 shadow-sm dark:bg-blue-900/20 dark:text-blue-300 translate-x-1"
                                        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/50 dark:hover:text-slate-50 hover:translate-x-1"
                                )}
                            >
                                {isActive && <div className="absolute left-0 top-1/2 -translate-y-1/2 h-8 w-1 bg-blue-600 rounded-r-full" />}
                                <item.icon className={cn("h-5 w-5 transition-colors relative z-10", isActive ? "text-blue-600 dark:text-blue-400" : "text-slate-400 group-hover:text-slate-600 dark:text-slate-500")} />
                                <span className="relative z-10">{item.label}</span>
                                {isActive && <ChevronRight className="ml-auto h-4 w-4 text-blue-600 dark:text-blue-400 opacity-100" />}
                            </Link>
                        );
                    })}
                </div>
            </aside>

            {/* Main Content */}
            <div
                className={cn(
                    "flex min-h-screen flex-col transition-all duration-300 ease-in-out",
                    "lg:pl-72"
                )}
            >
                {/* Top Header */}
                <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-200/50 bg-white/80 dark:bg-slate-950/80 px-8 backdrop-blur-md supports-[backdrop-filter]:bg-white/60">
                    <div className="flex items-center gap-4">
                        <Button
                            variant="ghost"
                            size="icon"
                            className="lg:hidden text-slate-500 hover:text-slate-700"
                            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                        >
                            {isSidebarOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </Button>
                    </div>

                    <div className="flex items-center gap-6">
                        <div className="relative hidden md:block group">
                            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
                            <Input
                                placeholder="Search records..."
                                className="pl-10 w-64 bg-slate-100/50 border-transparent focus:bg-white focus:border-blue-200 focus:ring-4 focus:ring-blue-50 transition-all rounded-full"
                            />
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 p-8 overflow-x-hidden">
                    <div className="mx-auto max-w-7xl animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
                        {children}
                    </div>
                </main>
            </div>
            {/* AI Chatbot Overlay */}
            <AIChatbot />
        </div>
    );
};

export default DashboardLayout;
