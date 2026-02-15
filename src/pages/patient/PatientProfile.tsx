import { useAuth } from "@/contexts/AuthContext";
import DashboardLayout from "@/components/DashboardLayout";
import { User, Activity, FileText } from "lucide-react";

const PatientProfile = () => {
    const { patientProfile } = useAuth();

    const profile = patientProfile || {
        hospitalId: "HSP1001", fullName: "John Doe", age: "32",
        dob: "1993-05-15", gender: "Male", phone: "+1 234 567 890", bloodGroup: "O+",
    };

    const healthData = profile.healthData || {
        vitals: { height: "--", weight: "--", bmi: "--", bp: "--", heartRate: "--", sugar: "--", spo2: "--" },
        history: ["No records found"]
    };

    return (
        <DashboardLayout>
            <div className="space-y-6">
                <div>
                    <h1 className="text-2xl font-bold text-foreground">My Profile</h1>
                    <p className="text-sm text-muted-foreground">View and manage your personal and medical details.</p>
                </div>

                <div className="medical-card p-6 max-w-2xl">
                    <h3 className="mb-6 flex items-center gap-2 text-lg font-semibold text-foreground">
                        <User className="h-5 w-5 text-medical-blue" /> Personal Information
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                        {[
                            ["Hospital ID", profile.hospitalId],
                            ["Full Name", profile.fullName],
                            ["Age", profile.age],
                            ["Gender", profile.gender],
                            ["Blood Group", profile.bloodGroup],
                            ["Phone", profile.phone],
                        ].map(([label, val]) => (
                            <div key={label} className="p-3 bg-secondary/50 rounded-lg">
                                <span className="block text-xs uppercase tracking-wider text-muted-foreground mb-1">{label}</span>
                                <p className="font-medium text-lg text-foreground">{val}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="medical-card p-6 max-w-2xl">
                    <h3 className="mb-6 flex items-center gap-2 text-lg font-semibold text-foreground">
                        <Activity className="h-5 w-5 text-medical-green" /> Health Report Summary
                    </h3>

                    <div className="space-y-6">
                        <div>
                            <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-3">Vitals {profile.healthData && <span className="text-xs text-medical-blue ml-2">(Extracted from {profile.files?.[0]?.name})</span>}</h4>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                                {[
                                    { label: "Height", value: healthData.vitals.height },
                                    { label: "Weight", value: healthData.vitals.weight },
                                    { label: "BMI", value: healthData.vitals.bmi },
                                    { label: "BP", value: healthData.vitals.bp },
                                ].map((stat) => (
                                    <div key={stat.label} className="p-3 bg-slate-50 dark:bg-slate-900/50 rounded-lg text-center border border-slate-100 dark:border-slate-800">
                                        <div className="text-xs text-muted-foreground">{stat.label}</div>
                                        <div className="font-semibold text-slate-900 dark:text-slate-100">{stat.value}</div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="border-t border-slate-100 dark:border-slate-800 pt-4">
                            <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-3">Medical History</h4>
                            <div className="flex flex-wrap gap-2">
                                {healthData.history.map(item => (
                                    <span key={item} className="px-3 py-1 rounded-full bg-medical-blue-light text-medical-blue text-sm font-medium border border-medical-blue/20">
                                        {item}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="border-t border-slate-100 dark:border-slate-800 pt-4">
                            <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-3">Recent Vitals Log</h4>
                            <div className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                                <div className="flex justify-between">
                                    <span>Heart Rate</span>
                                    <span className="font-medium text-slate-900 dark:text-white">{healthData.vitals.heartRate}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Sugar (Fasting)</span>
                                    <span className="font-medium text-slate-900 dark:text-white">{healthData.vitals.sugar}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>SpO2</span>
                                    <span className="font-medium text-slate-900 dark:text-white">{healthData.vitals.spo2}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="medical-card p-6 max-w-2xl mt-6">
                    <h3 className="mb-6 flex items-center gap-2 text-lg font-semibold text-foreground">
                        <FileText className="h-5 w-5 text-medical-blue" /> Uploaded Medical Documents
                    </h3>

                    {profile.files && profile.files.length > 0 ? (
                        <div className="space-y-3">
                            {profile.files.map((file: any, index: number) => (
                                <div key={index} className="flex items-center gap-3 rounded-lg bg-secondary p-3">
                                    <FileText className="h-8 w-8 text-medical-blue/50" />
                                    <div className="flex-1 min-w-0">
                                        <p className="font-medium text-foreground truncate">{file.name}</p>
                                        <p className="text-xs text-muted-foreground">{(file.size / 1024).toFixed(1)} KB</p>
                                    </div>
                                    <button className="text-xs font-medium text-primary hover:underline">View</button>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-sm text-muted-foreground">No documents uploaded.</p>
                    )}
                </div>
            </div>
        </DashboardLayout>
    );
};

export default PatientProfile;
