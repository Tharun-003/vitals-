import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Building2, Stethoscope, Search, ArrowRight, AlertCircle, Activity } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const departments = [
    { name: "General Medicine", keywords: ["fever", "weakness", "tired", "flu", "cold", "headache", "body pain"], description: "Primary care for common illnesses and general health checkups." },
    { name: "Cardiology", keywords: ["chest pain", "heart", "breath", "palpitation", "cholesterol", "bp"], description: "Specialized care for heart and cardiovascular system conditions." },
    { name: "Neurology", keywords: ["headache", "dizzy", "seizure", "numbness", "migraine", "confusion"], description: "Diagnosis and treatment of disorders of the nervous system." },
    { name: "Orthopedics", keywords: ["bone", "joint", "back pain", "knee", "fracture", "muscle"], description: "Care for bones, joints, ligaments, tendons, and muscles." },
    { name: "Dermatology", keywords: ["skin", "rash", "acne", "hair", "itch", "spot"], description: "Treatment for skin, hair, and nail conditions." },
    { name: "Emergency", keywords: ["severe", "bleeding", "accident", "trauma", "collapse"], description: "Immediate care for life-threatening or urgent medical situations." }
];

const PatientDepartment = () => {
    const [symptoms, setSymptoms] = useState("");
    const [recommendation, setRecommendation] = useState<typeof departments[0] | null>(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);

    const handleAnalyze = () => {
        if (!symptoms.trim()) return;

        setIsAnalyzing(true);

        // Simulate AI Analysis
        setTimeout(() => {
            const lowerSymptoms = symptoms.toLowerCase();
            const match = departments.find(dept =>
                dept.keywords.some(keyword => lowerSymptoms.includes(keyword))
            );

            setRecommendation(match || departments[0]); // Default to General Medicine
            setIsAnalyzing(false);
        }, 1500);
    };

    return (
        <DashboardLayout>
            <div className="space-y-6">
                <div>
                    <h1 className="text-2xl font-bold text-foreground">Find the Right Department</h1>
                    <p className="text-sm text-muted-foreground">Describe your symptoms, and our AI will recommend the best specialist for you.</p>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                    {/* Input Section */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Stethoscope className="h-5 w-5 text-primary" /> Describe Your Issue
                            </CardTitle>
                            <CardDescription>
                                Please provide details about what you are feeling.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <Textarea
                                placeholder="e.g., I have been having a severe headache and dizziness for the last 2 days..."
                                className="min-h-[150px] resize-none text-base"
                                value={symptoms}
                                onChange={(e) => setSymptoms(e.target.value)}
                            />
                            <Button
                                onClick={handleAnalyze}
                                disabled={!symptoms.trim() || isAnalyzing}
                                className="w-full"
                            >
                                {isAnalyzing ? (
                                    <>
                                        <Activity className="mr-2 h-4 w-4 animate-spin" /> Analyzing Symptoms...
                                    </>
                                ) : (
                                    <>
                                        <Search className="mr-2 h-4 w-4" /> Find Department
                                    </>
                                )}
                            </Button>
                        </CardContent>
                    </Card>

                    {/* Result Section */}
                    <div className="space-y-6">
                        {recommendation ? (
                            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                                <Card className="border-primary/20 bg-primary/5">
                                    <CardHeader>
                                        <div className="flex items-center gap-2 text-sm font-medium text-primary mb-2">
                                            <Building2 className="h-4 w-4" /> Recommended Department
                                        </div>
                                        <CardTitle className="text-2xl">{recommendation.name}</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <p className="text-muted-foreground mb-4 leading-relaxed">
                                            Based on your symptoms <strong>"{symptoms}"</strong>, we realize you might need consulting with <strong>{recommendation.name}</strong>.
                                            <br className="mb-2" />
                                            <span className="text-sm italic opacity-80">{recommendation.description}</span>
                                        </p>

                                        <div className="flex flex-wrap gap-2 mb-6">
                                            {recommendation.keywords.slice(0, 4).map(k => (
                                                <Badge key={k} variant="secondary" className="opacity-70">Related: {k}</Badge>
                                            ))}
                                        </div>

                                        <Button className="w-full gap-2" variant="default">
                                            Book Appointment <ArrowRight className="h-4 w-4" />
                                        </Button>
                                    </CardContent>
                                </Card>
                            </div>
                        ) : (
                            <div className="flex h-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-muted p-8 text-center text-muted-foreground">
                                <Building2 className="h-12 w-12 mb-4 opacity-20" />
                                <h3 className="text-lg font-medium mb-1">Awaiting Analysis</h3>
                                <p className="text-sm max-w-xs mx-auto">Enter your symptoms on the left to get a personalized department recommendation.</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* All Departments Grid */}
                <div>
                    <h3 className="text-lg font-semibold mb-4 mt-8 flex items-center gap-2">
                        <Building2 className="h-5 w-5 text-muted-foreground" /> Browse All Departments
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                        {departments.map(dept => (
                            <div key={dept.name} className="flex flex-col items-center justify-center p-4 rounded-lg border bg-card hover:bg-accent/50 transition-colors text-center gap-2 cursor-pointer group">
                                <Building2 className="h-6 w-6 text-muted-foreground group-hover:text-primary transition-colors" />
                                <span className="text-sm font-medium">{dept.name}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
};

export default PatientDepartment;
