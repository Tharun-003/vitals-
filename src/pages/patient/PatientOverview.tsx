import { useAuth } from "@/contexts/AuthContext";
import RiskBadge from "@/components/RiskBadge";
import StatCard from "@/components/StatCard";
import DashboardLayout from "@/components/DashboardLayout";
import { User, Heart, Activity, Calendar, Brain, Pill, Building2, ChevronRight, AlertTriangle } from "lucide-react";
import { motion } from "framer-motion";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from "recharts";

const riskData = [
    { week: "W1", score: 35 }, { week: "W2", score: 42 }, { week: "W3", score: 38 },
    { week: "W4", score: 55 }, { week: "W5", score: 48 }, { week: "W6", score: 40 },
];

const departments = ["General Medicine", "Cardiology", "Neurology", "Orthopedics", "Dermatology", "Emergency"];

const PatientOverview = () => {
    const { patientProfile } = useAuth();

    const profile = patientProfile || {
        hospitalId: "HSP1001", fullName: "John Doe", age: "32",
        dob: "1993-05-15", gender: "Male", phone: "+1 234 567 890", bloodGroup: "O+",
    };

    return (
        <DashboardLayout>
            <div className="space-y-8">
                <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <h1 className="text-3xl font-bold tracking-tight text-foreground">
                        Patient <span className="text-gradient-primary">Dashboard</span>
                    </h1>
                    <p className="mt-1 text-slate-500 dark:text-slate-400">
                        Welcome back, <span className="font-semibold text-foreground">{profile.fullName}</span>. Here's your health overview.
                    </p>
                </motion.div>

                {/* Stats Row */}
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    <StatCard title="Patient ID" value={profile.hospitalId} icon={User} color="blue" />
                    <StatCard title="Blood Group" value={profile.bloodGroup} icon={Heart} color="red" />
                    <StatCard title="Risk Level" value="Medium" icon={Activity} color="yellow" />
                    <StatCard title="Appointments" value={2} icon={Calendar} color="lavender" />
                </div>

                <div className="grid gap-6 lg:grid-cols-2">
                    {/* Profile Card */}
                    <div className="medical-card p-6 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                            <User className="h-32 w-32 text-medical-blue" />
                        </div>
                        <h3 className="mb-6 flex items-center gap-2 text-lg font-semibold text-foreground relative z-10">
                            <div className="p-2 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-medical-blue">
                                <User className="h-5 w-5" />
                            </div>
                            Profile Details
                        </h3>
                        <div className="grid grid-cols-2 gap-y-4 gap-x-8 text-sm relative z-10">
                            {[
                                ["Hospital ID", profile.hospitalId],
                                ["Full Name", profile.fullName],
                                ["Age", profile.age],
                                ["Gender", profile.gender],
                                ["Blood Group", profile.bloodGroup],
                                ["Phone", profile.phone],
                            ].map(([label, val]) => (
                                <div key={label} className="flex flex-col">
                                    <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{label}</span>
                                    <p className="font-medium text-base text-foreground mt-0.5">{val}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Risk Analysis */}
                    <div className="medical-card p-6">
                        <div className="mb-6 flex items-center justify-between">
                            <h3 className="flex items-center gap-2 text-lg font-semibold text-foreground">
                                <div className="p-2 rounded-lg bg-yellow-50 dark:bg-yellow-900/20 text-medical-yellow">
                                    <Brain className="h-5 w-5" />
                                </div>
                                AI Risk Analysis
                            </h3>
                            <RiskBadge level="medium" />
                        </div>
                        <p className="mb-6 text-sm text-slate-500 leading-relaxed">
                            Your health indicators suggest <span className="font-semibold text-yellow-600 dark:text-yellow-400">moderate attention needed</span>.
                            Regular monitoring of BP and sugar levels is recommended by the AI engine.
                        </p>
                        <div className="h-56 w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={riskData}>
                                    <defs>
                                        <linearGradient id="riskGrad" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="hsl(var(--medical-yellow))" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="hsl(var(--medical-yellow))" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                                    <XAxis
                                        dataKey="week"
                                        fontSize={12}
                                        tickLine={false}
                                        axisLine={false}
                                        stroke="hsl(var(--muted-foreground))"
                                        dy={10}
                                    />
                                    <YAxis
                                        fontSize={12}
                                        tickLine={false}
                                        axisLine={false}
                                        stroke="hsl(var(--muted-foreground))"
                                    />
                                    <Tooltip
                                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                                        cursor={{ stroke: 'hsl(var(--muted-foreground))', strokeWidth: 1, strokeDasharray: '4 4' }}
                                    />
                                    <Area
                                        type="monotone"
                                        dataKey="score"
                                        stroke="hsl(var(--medical-yellow))"
                                        fill="url(#riskGrad)"
                                        strokeWidth={3}
                                        activeDot={{ r: 6, strokeWidth: 0 }}
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Department Recommendation */}
                    <div className="medical-card p-6">
                        <h3 className="mb-6 flex items-center gap-2 text-lg font-semibold text-foreground">
                            <div className="p-2 rounded-lg bg-purple-50 dark:bg-purple-900/20 text-medical-lavender">
                                <Building2 className="h-5 w-5" />
                            </div>
                            Recommended Department
                        </h3>
                        <div className="rounded-xl bg-gradient-to-br from-purple-50 to-indigo-50 dark:from-purple-900/20 dark:to-indigo-900/20 p-5 border border-purple-100 dark:border-purple-900/30">
                            <div className="flex justify-between items-start">
                                <div>
                                    <p className="text-xl font-bold text-slate-800 dark:text-slate-100">General Medicine</p>
                                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                                        Based on your reported symptoms of <span className="font-semibold">mild fever</span> and <span className="font-semibold">fatigue</span>, our AI recommends a general consultation.
                                    </p>
                                </div>
                                <div className="h-10 w-10 bg-white dark:bg-slate-800 rounded-full flex items-center justify-center shadow-sm">
                                    <ChevronRight className="h-5 w-5 text-purple-500" />
                                </div>
                            </div>
                        </div>
                        <div className="mt-6">
                            <p className="text-xs font-semibold text-muted-foreground uppercase mb-3">Other Related Departments</p>
                            <div className="flex flex-wrap gap-2">
                                {departments.map(d => (
                                    <span key={d} className="rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-3 py-1 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-default">
                                        {d}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Medicine Suggestions */}
                    <div className="medical-card p-6">
                        <h3 className="mb-6 flex items-center gap-2 text-lg font-semibold text-foreground">
                            <div className="p-2 rounded-lg bg-green-50 dark:bg-green-900/20 text-medical-green">
                                <Pill className="h-5 w-5" />
                            </div>
                            Medicine Suggestions
                        </h3>
                        <div className="space-y-3">
                            {[
                                { name: "Paracetamol 500mg", note: "For fever and mild pain", type: "Tablet" },
                                { name: "Cetirizine 10mg", note: "For allergy symptoms", type: "Tablet" },
                                { name: "Vitamin D3", note: "Supplement based on your reports", type: "Capsule" },
                            ].map((med, i) => (
                                <div key={med.name} className="group flex items-center gap-4 rounded-xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 hover:border-green-200 dark:hover:border-green-900/50 hover:shadow-md transition-all duration-300">
                                    <div className="h-10 w-10 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center shrink-0">
                                        <Pill className="h-5 w-5 text-medical-green" />
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex justify-between items-center">
                                            <p className="font-semibold text-foreground">{med.name}</p>
                                            <span className="text-[10px] uppercase font-bold text-slate-400 bg-slate-50 dark:bg-slate-800 px-2 py-0.5 rounded">{med.type}</span>
                                        </div>
                                        <p className="text-sm text-muted-foreground mt-0.5">{med.note}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="mt-4 flex items-center gap-2 text-xs text-amber-600 dark:text-amber-500 bg-amber-50 dark:bg-amber-900/20 p-3 rounded-lg">
                            <AlertTriangle className="h-4 w-4 shrink-0" />
                            <p>AI suggestions are for reference only. Please consult your doctor.</p>
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
};

export default PatientOverview;
