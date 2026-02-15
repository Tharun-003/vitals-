import { useState, useEffect } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { toast } from "sonner";
import { CalendarCheck, ChevronRight, Activity, FileText, CheckCircle2 } from "lucide-react";

interface ReviewRecord {
    id: string;
    date: string;
    feeling: string;
    improvement: string;
    notes: string;
    timestamp: number;
}

const PatientWeeklyReview = () => {
    const [step, setStep] = useState(1);
    const [feeling, setFeeling] = useState("");
    const [improvement, setImprovement] = useState("");
    const [notes, setNotes] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [reviewComplete, setReviewComplete] = useState(false);

    // Context Data
    const [symptomCount, setSymptomCount] = useState(0);
    const [docCount, setDocCount] = useState(0);

    useEffect(() => {
        // Load context data for the review
        const symptoms = JSON.parse(localStorage.getItem("medical_symptoms_db") || "[]");
        const docs = JSON.parse(localStorage.getItem("patient_documents_db") || "[]");
        setSymptomCount(symptoms.length);
        setDocCount(docs.length);

        // Check if review already done this week (mock check)
        const reviews = JSON.parse(localStorage.getItem("patient_weekly_reviews") || "[]");
        if (reviews.length > 0) {
            const lastReview = reviews[0];
            const daysSince = (Date.now() - lastReview.timestamp) / (1000 * 60 * 60 * 24);
            if (daysSince < 7) {
                // setReviewComplete(true); // Uncomment to enforce weekly limit
            }
        }
    }, []);

    const handleSubmit = () => {
        setIsSubmitting(true);
        setTimeout(() => {
            const newReview: ReviewRecord = {
                id: crypto.randomUUID(),
                date: new Date().toLocaleDateString(),
                feeling,
                improvement,
                notes,
                timestamp: Date.now()
            };

            const existingReviews = JSON.parse(localStorage.getItem("patient_weekly_reviews") || "[]");
            localStorage.setItem("patient_weekly_reviews", JSON.stringify([newReview, ...existingReviews]));

            setIsSubmitting(false);
            setReviewComplete(true);
            toast.success("Weekly Review Submitted", {
                description: "Your health progress has been logged."
            });
        }, 1500);
    };

    return (
        <DashboardLayout>
            <div className="max-w-3xl mx-auto space-y-8">
                <div>
                    <h1 className="text-3xl font-bold text-foreground flex items-center gap-3">
                        <CalendarCheck className="h-8 w-8 text-primary" /> Weekly Health Review
                    </h1>
                    <p className="text-muted-foreground mt-2">
                        A quick check-in to track your progress and adjust your care plan.
                    </p>
                </div>

                {!reviewComplete ? (
                    <div className="grid gap-6">
                        {/* Context Cards */}
                        <div className="grid grid-cols-2 gap-4">
                            <Card className="bg-blue-50/50 dark:bg-blue-950/20 border-blue-100 dark:border-blue-900">
                                <CardContent className="p-4 flex items-center gap-4">
                                    <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg text-blue-600">
                                        <Activity className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-muted-foreground">System Backlog</p>
                                        <p className="text-xl font-bold">{symptomCount} Symptoms Logged</p>
                                    </div>
                                </CardContent>
                            </Card>
                            <Card className="bg-indigo-50/50 dark:bg-indigo-950/20 border-indigo-100 dark:border-indigo-900">
                                <CardContent className="p-4 flex items-center gap-4">
                                    <div className="p-2 bg-indigo-100 dark:bg-indigo-900 rounded-lg text-indigo-600">
                                        <FileText className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-muted-foreground">Medical Reports</p>
                                        <p className="text-xl font-bold">{docCount} Files Analyzed</p>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>

                        <Card className="border-t-4 border-t-primary shadow-lg">
                            <CardHeader>
                                <CardTitle>Question {step} of 3</CardTitle>
                                <CardDescription>
                                    {step === 1 && "Start by assessing your overall feeling this week."}
                                    {step === 2 && "Compare your condition to last week."}
                                    {step === 3 && "Any additional details for your doctor?"}
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                {step === 1 && (
                                    <div className="space-y-4 animate-in fade-in slide-in-from-right-4">
                                        <Label className="text-lg">How do you feel today?</Label>
                                        <RadioGroup value={feeling} onValueChange={setFeeling} className="grid grid-cols-2 gap-4">
                                            {["Great", "Good", "Okay", "Poor", "Terrible"].map((opt) => (
                                                <div key={opt}>
                                                    <RadioGroupItem value={opt} id={opt} className="peer sr-only" />
                                                    <Label
                                                        htmlFor={opt}
                                                        className="flex flex-col items-center justify-center rounded-xl border-2 border-muted p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary peer-data-[state=checked]:text-primary cursor-pointer transition-all"
                                                    >
                                                        <span className="text-lg font-semibold">{opt}</span>
                                                    </Label>
                                                </div>
                                            ))}
                                        </RadioGroup>
                                    </div>
                                )}

                                {step === 2 && (
                                    <div className="space-y-4 animate-in fade-in slide-in-from-right-4">
                                        <Label className="text-lg">Is your condition improving?</Label>
                                        <RadioGroup value={improvement} onValueChange={setImprovement} className="grid grid-cols-1 gap-3">
                                            {[
                                                "Yes, significantly better",
                                                "Yes, slightly better",
                                                "No change",
                                                "No, slightly worse",
                                                "No, significantly worse"
                                            ].map((opt) => (
                                                <div key={opt} className="flex items-center space-x-2 border rounded-lg p-3 hover:bg-accent cursor-pointer transition-colors" onClick={() => setImprovement(opt)}>
                                                    <RadioGroupItem value={opt} id={opt} />
                                                    <Label htmlFor={opt} className="flex-1 cursor-pointer">{opt}</Label>
                                                </div>
                                            ))}
                                        </RadioGroup>
                                    </div>
                                )}

                                {step === 3 && (
                                    <div className="space-y-4 animate-in fade-in slide-in-from-right-4">
                                        <Label className="text-lg">Additional Notes (Optional)</Label>
                                        <Textarea
                                            placeholder="Describe any specific issues, side effects, or questions..."
                                            className="min-h-[120px] text-base"
                                            value={notes}
                                            onChange={(e) => setNotes(e.target.value)}
                                        />
                                    </div>
                                )}
                            </CardContent>
                            <div className="p-6 border-t bg-secondary/20 flex justify-between">
                                <Button
                                    variant="outline"
                                    onClick={() => setStep(s => Math.max(1, s - 1))}
                                    disabled={step === 1}
                                >
                                    Back
                                </Button>

                                {step < 3 ? (
                                    <Button
                                        onClick={() => setStep(s => Math.min(3, s + 1))}
                                        disabled={(step === 1 && !feeling) || (step === 2 && !improvement)}
                                    >
                                        Next <ChevronRight className="ml-2 h-4 w-4" />
                                    </Button>
                                ) : (
                                    <Button onClick={handleSubmit} disabled={isSubmitting}>
                                        {isSubmitting ? "Submitting..." : "Complete Review"}
                                    </Button>
                                )}
                            </div>
                        </Card>
                    </div>
                ) : (
                    <Card className="bg-green-50/50 dark:bg-green-900/10 border-green-200 dark:border-green-800 animate-in zoom-in-95 duration-500">
                        <CardContent className="flex flex-col items-center justify-center p-12 text-center space-y-4">
                            <div className="h-16 w-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center text-green-600 dark:text-green-400 mb-2">
                                <CheckCircle2 className="h-8 w-8" />
                            </div>
                            <h2 className="text-2xl font-bold text-green-800 dark:text-green-300">You're All Set!</h2>
                            <p className="text-green-700 dark:text-green-400 max-w-md">
                                Thank you for completing your weekly review. Your doctor will review this alongside your medical reports and symptom logs.
                            </p>
                            <Button
                                variant="outline"
                                className="mt-6 border-green-200 text-green-700 hover:bg-green-100"
                                onClick={() => { setStep(1); setFeeling(""); setImprovement(""); setNotes(""); setReviewComplete(false); }}
                            >
                                Submit Another Review (Debug)
                            </Button>
                        </CardContent>
                    </Card>
                )}
            </div>
        </DashboardLayout>
    );
};

export default PatientWeeklyReview;
