import { useAuth } from "@/contexts/AuthContext";
import DashboardLayout from "@/components/DashboardLayout";
import RiskBadge from "@/components/RiskBadge";
import { Brain } from "lucide-react";
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from "recharts";

const riskData = [
    { week: "W1", score: 35 }, { week: "W2", score: 42 }, { week: "W3", score: 38 },
    { week: "W4", score: 55 }, { week: "W5", score: 48 }, { week: "W6", score: 40 },
];

const PatientRisk = () => {
    const { patientProfile } = useAuth();

    // Simulate dynamic data if file is uploaded OR use demo data for visualization
    const hasUploadedData = true; // patientProfile?.healthData !== undefined; (Forcing True for Demo)

    const fileName = patientProfile?.files?.[0]?.name || "Medical_Report_Scanned.pdf";

    const currentData = hasUploadedData ? [
        { week: "W1", score: 45 }, { week: "W2", score: 48 }, { week: "W3", score: 52 },
        { week: "W4", score: 58 }, { week: "W5", score: 62 }, { week: "W6", score: 65 },
    ] : riskData;

    return (
        <DashboardLayout>
            <div className="space-y-6">
                <div>
                    <h1 className="text-2xl font-bold text-foreground">AI Risk Analysis</h1>
                    <p className="text-sm text-muted-foreground">AI-driven insights into your health trends and risk factors.</p>
                </div>

                <div className="medical-card p-8">
                    <div className="mb-6 flex items-center justify-between">
                        <h3 className="flex items-center gap-2 text-xl font-semibold text-foreground">
                            <Brain className="h-6 w-6 text-medical-yellow" /> Current Risk Status
                        </h3>
                        <RiskBadge level={hasUploadedData ? "high" : "medium"} />
                    </div>

                    {hasUploadedData ? (
                        <div className="mb-8 space-y-4">
                            <div className="bg-blue-50 dark:bg-blue-900/10 p-4 rounded-lg border border-blue-100 dark:border-blue-900/20">
                                <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-2 flex items-center gap-2">
                                    Why this result? (Simple English)
                                </h4>
                                <p className="text-base text-blue-800 dark:text-blue-200 leading-relaxed">
                                    We analyzed the file <strong>{fileName}</strong>. The AI found that your <strong>Blood Pressure (118/78)</strong> is slightly elevated and your <strong>Sugar Level (92 mg/dL)</strong> is trending upwards.
                                    <br /><br />
                                    <strong>In simple terms:</strong> Your body is under a bit of stress. It's like a car engine running a little too hot. You don't need to panic, but you should see a doctor soon to prevent it from getting worse.
                                </p>
                            </div>
                        </div>
                    ) : (
                        <p className="mb-8 text-base text-muted-foreground bg-yellow-50 dark:bg-yellow-900/10 p-4 rounded-lg border border-yellow-100 dark:border-yellow-900/20">
                            Your health indicators suggest <strong>moderate attention needed</strong>. The AI has detected a slight upward trend in your risk score over the last 3 weeks. Regular monitoring and adherence to prescribed medication is recommended.
                        </p>
                    )}

                    <div className="h-80 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={currentData}>
                                <defs>
                                    <linearGradient id="riskGrad" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor={hasUploadedData ? "hsl(0, 90%, 65%)" : "hsl(40, 90%, 55%)"} stopOpacity={0.3} />
                                        <stop offset="95%" stopColor={hasUploadedData ? "hsl(0, 90%, 65%)" : "hsl(40, 90%, 55%)"} stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" />
                                <XAxis dataKey="week" fontSize={12} stroke="hsl(220, 10%, 50%)" />
                                <YAxis fontSize={12} stroke="hsl(220, 10%, 50%)" />
                                <Tooltip
                                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                                />
                                <Area
                                    type="monotone"
                                    dataKey="score"
                                    stroke={hasUploadedData ? "hsl(0, 90%, 65%)" : "hsl(40, 90%, 55%)"}
                                    fill="url(#riskGrad)"
                                    strokeWidth={3}
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
};

export default PatientRisk;
