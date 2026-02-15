import DashboardLayout from "@/components/DashboardLayout";
import { Activity, ClipboardList } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

const PatientSymptoms = () => {
    return (
        <DashboardLayout>
            <div className="max-w-3xl mx-auto space-y-8">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-foreground">
                        Symptom <span className="text-gradient-primary">Log</span>
                    </h1>
                    <p className="mt-2 text-slate-500 dark:text-slate-400">
                        Record how you're feeling today to help our AI track your health progress.
                    </p>
                </div>

                <div className="medical-card p-6">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="p-2 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-600">
                            <Activity className="h-6 w-6" />
                        </div>
                        <h2 className="text-xl font-semibold">How are you feeling?</h2>
                    </div>

                    <div className="space-y-4">
                        <Textarea
                            placeholder="Describe your symptoms (e.g., heading, fever, nausea)..."
                            className="min-h-[150px] resize-none text-base p-4 rounded-xl border-slate-200 dark:border-slate-800 focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900 transition-all"
                        />
                        <div className="flex justify-end">
                            <Button size="lg" className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg shadow-blue-500/25 rounded-xl">
                                <ClipboardList className="mr-2 h-5 w-5" />
                                Save Entry
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
};

export default PatientSymptoms;
