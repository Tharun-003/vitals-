import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import DashboardLayout from "@/components/DashboardLayout";
import { Pill, Building2, Stethoscope, Search, FileText, AlertTriangle, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";

// Helper icons (simple placeholders if lucide doesn't have specific ones imported)
const ActivityIcon = ({ className }: { className?: string }) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 12h-4l-3 9L9 3l-3 9H2" /></svg>;
const BrainIcon = ({ className }: { className?: string }) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.98-3A2.5 2.5 0 0 1 9.5 2Z" /><path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 14.5 2Z" /></svg>;
const BoneIcon = ({ className }: { className?: string }) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M17 10c.7-.7 1.69 0 2.5 0a2.5 2.5 0 1 0 0-5 .5.5 0 0 1-.5-.5 2.5 2.5 0 1 0-5 0c0 .81.7 1.8 0 2.5l-7 7c-.7.7-1.69 0-2.5 0a2.5 2.5 0 0 0 0 5c.28 0 .5.22.5.5a2.5 2.5 0 1 0 5 0c0-.81-.7-1.8 0-2.5Z" /></svg>;
const SkinIcon = ({ className }: { className?: string }) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10" /><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" /></svg>;
const BabyIcon = ({ className }: { className?: string }) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M9 12h.01" /><path d="M15 12h.01" /><path d="M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5" /><path d="M19 6.3a9 9 0 0 1 1.8 3.9 2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 15" /></svg>;
const StomachIcon = ({ className }: { className?: string }) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M12 2a4 4 0 0 1 4 4v2a8 8 0 0 1-8 8H7a4 4 0 0 1-4-4v-4a4 4 0 0 1 4-4h1" /><path d="M16 16v.01" /><path d="M14 6h2a2 2 0 0 1 2 2v4" /></svg>; // Simplified stomach-ish
const LungsIcon = ({ className }: { className?: string }) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M8 3v3a2 2 0 0 1-2 2H3m0 0a6 6 0 0 0 6 6h6a6 6 0 0 0 6-6H18a2 2 0 0 1-2-2V3m-4 12v6" /></svg>; // Abstract lungs
const EarIcon = ({ className }: { className?: string }) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M6 8.5a6.5 6.5 0 1 1 13 0c0 6-6 6-6 10a3.5 3.5 0 1 1-7 0" /><path d="M15 8.5a2.5 2.5 0 0 0-5 0v1a2 2 0 1 0 4 0v-1" /></svg>;
const EyeIcon = ({ className }: { className?: string }) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M2.5 12c5-5 14.5-5 19.5 0-5 5-14.5 5-19.5 0Z" /><circle cx="12" cy="12" r="3" /></svg>;
const MindIcon = ({ className }: { className?: string }) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M12 3a7 7 0 0 1 7 7c0 2-1 4-3 5 0 2 1 3 3 3v1a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-1c2 0 3-1 3-3-2-1-3-3-3-5a7 7 0 0 1 7-7Z" /><circle cx="12" cy="10" r="2" /></svg>; // Head/Mind
const KidneyIcon = ({ className }: { className?: string }) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M8 8a4 4 0 1 1 8 0c0 4-4 8-8 10-4-2-8-6-8-10" /><path d="M12 8v8" /></svg>; // Abstract Uro

const domains = [
    { id: "gen", name: "General Health", icon: Building2 },
    { id: "cardio", name: "Cardiology", icon: ActivityIcon },
    { id: "neuro", name: "Neurology", icon: BrainIcon },
    { id: "ortho", name: "Orthopedics", icon: BoneIcon },
    { id: "derma", name: "Dermatology", icon: SkinIcon },
    { id: "pedia", name: "Pediatrics", icon: BabyIcon },
    { id: "gastro", name: "Gastroenterology", icon: StomachIcon },
    { id: "pulmo", name: "Pulmonology", icon: LungsIcon },
    { id: "ent", name: "ENT", icon: EarIcon },
    { id: "eye", name: "Ophthalmology", icon: EyeIcon },
    { id: "psych", name: "Psychiatry", icon: MindIcon },
    { id: "uro", name: "Urology", icon: KidneyIcon }
];


const PatientMedicines = () => {
    const { patientProfile } = useAuth();
    const [selectedDomain, setSelectedDomain] = useState<string | null>(null);
    const [symptoms, setSymptoms] = useState("");
    const [recommendations, setRecommendations] = useState<any[]>([]);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [analysisDone, setAnalysisDone] = useState(false);

    const handleAnalyze = () => {
        if (!symptoms.trim() || !selectedDomain) return;
        setIsAnalyzing(true);
        setAnalysisDone(false);

        // Simulate AI Analysis with PDF Context
        setTimeout(() => {
            const hasPDF = patientProfile?.files && patientProfile.files.length > 0;
            const pdfName = hasPDF ? patientProfile.files![0].name : "No Report";

            // Mock logic based on domain
            let meds: any[] = [];
            switch (selectedDomain) {
                case "gen":
                    meds = [{ name: "Paracetamol 650mg", dosage: "Twice daily", note: "For fever/body pain" }, { name: "Vitamin C", dosage: "Once daily", note: "Immunity boost" }];
                    break;
                case "cardio":
                    meds = [{ name: "Aspirin 75mg", dosage: "Once daily", note: "Blood thinner (Consult Doctor)" }, { name: "Atorvastatin 10mg", dosage: "At night", note: "Cholesterol management" }];
                    break;
                case "neuro":
                    meds = [{ name: "Naproxen 500mg", dosage: "As needed", note: "For severe headache" }];
                    break;
                case "ortho":
                    meds = [{ name: "Ibuprofen 400mg", dosage: "Twice daily", note: "Pain & inflammation" }, { name: "Calcium + Vit D3", dosage: "Once daily", note: "Bone strength" }];
                    break;
                case "derma":
                    meds = [{ name: "Cetirizine 10mg", dosage: "At night", note: "For itching/allergy" }, { name: "Calamine Lotion", dosage: "Apply externally", note: "Soothing agent" }];
                    break;
                case "pedia":
                    meds = [{ name: "Paracetamol Syrup", dosage: "5ml per 10kg", note: "For fever (Consult)" }];
                    break;
                case "gastro":
                    meds = [{ name: "Pantoprazole 40mg", dosage: "Before breakfast", note: "For acidity/gastritis" }, { name: "Ondansetron 4mg", dosage: "As needed", note: "For nausea/vomiting" }];
                    break;
                case "pulmo":
                    meds = [{ name: "Levosalbutamol Inhaler", dosage: "SOS", note: "For breathlessness" }, { name: "Montelukast 10mg", dosage: "At night", note: "For allergy/asthma" }];
                    break;
                case "ent":
                    meds = [{ name: "Otrivin Nasal Drops", dosage: "2 drops twice", note: "Nasal congestion" }, { name: "Amoxicillin 500mg", dosage: "Thrice daily", note: "Antibiotic (Prescription only)" }];
                    break;
                case "eye":
                    meds = [{ name: "Carboxymethylcellulose Drops", dosage: "4 times daily", note: "Dry eyes lubricant" }, { name: "Ciprofloxacin Eye Drops", dosage: "Twice daily", note: "For infection (Consult)" }];
                    break;
                case "psych":
                    meds = [{ name: "Melatonin 3mg", dosage: "30 min before sleep", note: "Sleep aid (Supplement)" }, { name: "Escitalopram 10mg", dosage: "Morning", note: "For anxiety (Strictly Rx)" }];
                    break;
                case "uro":
                    meds = [{ name: "Cranberry Extract Sachet", dosage: "Once daily", note: "UTI prevention" }, { name: "Tamsulosin 0.4mg", dosage: "After dinner", note: "For flow improvement (Rx)" }];
                    break;
                default:
                    meds = [{ name: "Multivitamin", dosage: "Once daily", note: "General supplement" }];
            }

            setRecommendations(meds);
            setIsAnalyzing(false);
            setAnalysisDone(true);
        }, 2000);
    };

    return (
        <DashboardLayout>
            <div className="space-y-6">
                <div>
                    <h1 className="text-2xl font-bold text-foreground">AI Medicine Suggestions</h1>
                    <p className="text-sm text-muted-foreground">Select a domain and describe symptoms to get PDF-enhanced suggestions.</p>
                </div>

                {/* 1. Domain Selection */}
                <Card>
                    <CardHeader>
                        <CardTitle className="text-lg">1. Select Health Domain</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                            {domains.map(dom => (
                                <button
                                    key={dom.id}
                                    onClick={() => { setSelectedDomain(dom.id); setAnalysisDone(false); }}
                                    className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all ${selectedDomain === dom.id ? "border-primary bg-primary/5 text-primary" : "border-transparent bg-secondary hover:bg-secondary/80 text-muted-foreground"}`}
                                >
                                    <dom.icon className="h-8 w-8 mb-2" />
                                    <span className="text-sm font-medium text-center">{dom.name}</span>
                                </button>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                {/* 2. Symptom Input */}
                {selectedDomain && (
                    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div className="grid md:grid-cols-3 gap-6">
                            <Card className="md:col-span-1 border-primary/20 h-fit">
                                <CardHeader>
                                    <CardTitle className="text-lg flex items-center gap-2">
                                        <Stethoscope className="h-5 w-5 text-primary" /> 2. Symptoms
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <Textarea
                                        placeholder={`Describe your ${domains.find(d => d.id === selectedDomain)?.name} related symptoms...`}
                                        value={symptoms}
                                        onChange={e => setSymptoms(e.target.value)}
                                        className="min-h-[120px]"
                                    />

                                    {patientProfile?.files && patientProfile.files.length > 0 && (
                                        <div className="text-xs text-muted-foreground flex items-center gap-1 bg-secondary/50 p-2 rounded">
                                            <FileText className="h-3 w-3" />
                                            Active Context: {patientProfile.files[0].name}
                                        </div>
                                    )}

                                    <Button onClick={handleAnalyze} disabled={isAnalyzing || !symptoms.trim()} className="w-full">
                                        {isAnalyzing ? "Analyzing Report & Symptoms..." : "Get Suggestions"}
                                    </Button>
                                </CardContent>
                            </Card>

                            {/* 3. Results */}
                            <div className="md:col-span-2">
                                {analysisDone ? (
                                    <Card className="border-green-500/20 bg-green-50/10 dark:bg-green-900/5 h-full">
                                        <CardHeader>
                                            <CardTitle className="flex items-center gap-2 text-green-700 dark:text-green-400">
                                                <CheckCircle2 className="h-6 w-6" /> Suggested Medications
                                            </CardTitle>
                                            <CardDescription>
                                                Based on your symptoms and uploaded medical report analysis.
                                            </CardDescription>
                                        </CardHeader>
                                        <CardContent>
                                            <div className="space-y-4">
                                                {recommendations.map((med, idx) => (
                                                    <div key={idx} className="flex items-start gap-4 p-4 rounded-lg bg-white dark:bg-slate-900 border shadow-sm">
                                                        <div className="p-2 rounded-full bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400">
                                                            <Pill className="h-6 w-6" />
                                                        </div>
                                                        <div className="flex-1">
                                                            <div className="flex justify-between items-start">
                                                                <div>
                                                                    <h4 className="font-bold text-lg">{med.name}</h4>
                                                                    <p className="text-sm text-muted-foreground">{med.note}</p>
                                                                </div>
                                                                <Badge variant="outline" className="text-green-600 border-green-200 bg-green-50">
                                                                    {med.dosage}
                                                                </Badge>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>

                                            <div className="mt-6 flex items-start gap-2 p-3 bg-amber-50 text-amber-800 dark:bg-amber-900/20 dark:text-amber-200 rounded-md text-sm">
                                                <AlertTriangle className="h-5 w-5 shrink-0" />
                                                <p>
                                                    <strong>AI Disclaimer:</strong> These suggestions are generated by AI correlating your symptoms with your medical history. This is NOT a prescription. Please consult a confirmed doctor before intake.
                                                </p>
                                            </div>
                                        </CardContent>
                                    </Card>
                                ) : (
                                    <div className="h-full flex flex-col items-center justify-center p-8 border-2 border-dashed rounded-xl text-muted-foreground">
                                        <Search className="h-12 w-12 mb-4 opacity-20" />
                                        <p>Enter symptoms and click "Get Suggestions" to see results.</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
};

export default PatientMedicines;
