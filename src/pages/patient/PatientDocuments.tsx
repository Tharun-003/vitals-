import { useState, useEffect } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Upload, FileText, Trash2, CheckCircle, Brain, Stethoscope, Activity, FileStack } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

interface MedicalDocument {
    id: string;
    name: string;
    date: string;
    size: string;
    type: string;
}

const PatientDocuments = () => {
    const [documents, setDocuments] = useState<MedicalDocument[]>([]);
    const [isUploading, setIsUploading] = useState(false);
    const [emrData, setEmrData] = useState<string | null>(null);
    const [isGenerating, setIsGenerating] = useState(false);

    useEffect(() => {
        const loadDocs = () => {
            const stored = localStorage.getItem("patient_documents_db");
            if (stored) {
                setDocuments(JSON.parse(stored));
            }
        };
        loadDocs();
        window.addEventListener("storage", loadDocs);
        return () => window.removeEventListener("storage", loadDocs);
    }, []);

    const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
        const files = event.target.files;
        if (!files || files.length === 0) return;

        setIsUploading(true);

        // Simulate upload delay
        setTimeout(() => {
            const newDocs: MedicalDocument[] = Array.from(files).map(file => ({
                id: crypto.randomUUID(),
                name: file.name,
                date: new Date().toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric'
                }),
                size: (file.size / 1024).toFixed(2) + " KB",
                type: file.type
            }));

            const updatedDocs = [...newDocs, ...documents];
            setDocuments(updatedDocs);
            localStorage.setItem("patient_documents_db", JSON.stringify(updatedDocs));

            setIsUploading(false);
            toast.success("Documents Uploaded", {
                description: `${newDocs.length} file(s) securely added to your records.`
            });

            // Reset input
            event.target.value = '';
        }, 1500);
    };

    const handleDelete = (id: string) => {
        const updated = documents.filter(d => d.id !== id);
        setDocuments(updated);
        localStorage.setItem("patient_documents_db", JSON.stringify(updated));
        toast.info("Document removed");
        toast.info("Document removed");
    };

    const handleGenerateEMR = () => {
        setIsGenerating(true);
        setEmrData(null);

        // Fetch symptoms from DB (localStorage)
        const symptomData = localStorage.getItem("medical_symptoms_db");
        const symptoms: any[] = symptomData ? JSON.parse(symptomData) : [];

        setTimeout(() => {
            const hasDocs = documents.length > 0;
            const hasSymptoms = symptoms.length > 0;

            if (!hasDocs && !hasSymptoms) {
                setEmrData("Insufficient data to generate EMR. Please upload medical records or log symptoms.");
                setIsGenerating(false);
                return;
            }

            // Mock AI Generation Logic
            const latestSymptom = hasSymptoms ? symptoms[0] : null;
            const docNames = documents.map(d => d.name).join(", ");
            const symptomList = symptoms.slice(0, 3).map((s: any) => s.symptom).join(", ");

            const generatedReport = `
**Electronic Medical Record (AI-Generated Summary)**
*Date: ${new Date().toLocaleDateString()}*

**1. Patient Context**
- **Medical Reports Analyzed:** ${documents.length} file(s) (${docNames || "None"})
- **Recorded Symptoms:** ${symptomList || "None reported"}

**2. Clinical Analysis**
${hasSymptoms ? `Patient has reported recurring episodes of **${latestSymptom.symptom}** (Severity: ${latestSymptom.severity}). Correlation with uploaded blood reports suggests stable inflammatory markers, but clinical correlation is advised.` : "No active symptoms reported. Analysis based solely on historical medical documents."}
${hasDocs ? `Review of **${documents[0].name}** indicates normal range parameters, though monitoring is recommended for any anomalies mentioned in the specific report text.` : "No medical documents available to cross-reference with reported symptoms."}

**3. Recommendations**
- Continue monitoring of ${latestSymptom ? latestSymptom.symptom : "vital signs"}.
- Suggested consultation: **${latestSymptom?.symptom.toLowerCase().includes("heart") ? "Cardiology" : latestSymptom?.symptom.toLowerCase().includes("skin") ? "Dermatology" : "General Physician"}**.
            `;

            setEmrData(generatedReport);
            setIsGenerating(false);
            toast.success("EMR Generated Successfully");
        }, 2500);
    };

    return (
        <DashboardLayout>
            <div className="space-y-6 max-w-4xl mx-auto">
                <div>
                    <h1 className="text-2xl font-bold text-foreground">Medical Documents</h1>
                    <p className="text-sm text-muted-foreground">Securely upload and manage your health records.</p>
                </div>

                <div className="grid gap-6">
                    {/* Upload Area */}
                    <div className="medical-card p-8 border-2 border-dashed border-indigo-100 dark:border-indigo-900 bg-indigo-50/30 dark:bg-indigo-950/20 hover:bg-indigo-50/60 transition-colors">
                        <div className="flex flex-col items-center justify-center text-center">
                            <div className="p-4 bg-white dark:bg-slate-900 rounded-full shadow-sm mb-4">
                                {isUploading ? (
                                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
                                ) : (
                                    <Upload className="h-8 w-8 text-indigo-600 dark:text-indigo-400" />
                                )}
                            </div>
                            <h3 className="text-lg font-semibold text-foreground mb-2">
                                {isUploading ? "Uploading..." : "Upload Medical Records"}
                            </h3>
                            <p className="text-sm text-muted-foreground max-w-sm mb-6">
                                Drag and drop your files here, or click to browse. Supported formats: PDF, JPG, PNG, DOCX.
                            </p>
                            <label className="relative">
                                <Button disabled={isUploading} className="pointer-events-none">
                                    Select Files
                                </Button>
                                <input
                                    type="file"
                                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                    multiple
                                    accept=".pdf,.doc,.docx,.jpg,.png"
                                    onChange={handleFileUpload}
                                    disabled={isUploading}
                                />
                            </label>
                        </div>
                    </div>

                    {/* Documents List */}
                    <div className="space-y-4">
                        <h3 className="font-semibold text-lg flex items-center gap-2">
                            <FileText className="h-5 w-5 text-indigo-600" />
                            Your Records ({documents.length})
                        </h3>

                        {documents.length === 0 ? (
                            <div className="text-center py-12 bg-secondary/30 rounded-xl border border-dashed">
                                <p className="text-muted-foreground">No documents uploaded yet.</p>
                            </div>
                        ) : (
                            <div className="grid gap-3">
                                {documents.map((doc) => (
                                    <div key={doc.id} className="group flex items-center gap-4 p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md transition-all">
                                        <div className="h-10 w-10 rounded-lg bg-indigo-50 dark:bg-indigo-900/20 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                                            <FileText className="h-5 w-5" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <h4 className="font-medium text-foreground truncate" title={doc.name}>{doc.name}</h4>
                                            <div className="flex items-center gap-3 text-xs text-muted-foreground mt-0.5">
                                                <span>{doc.date}</span>
                                                <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                                                <span>{doc.size}</span>
                                            </div>
                                        </div>
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            onClick={() => handleDelete(doc.id)}
                                            className="text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20"
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* AI EMR Generation Section */}
                    <Card className="border-indigo-200 dark:border-indigo-800 bg-indigo-50/10 dark:bg-indigo-950/10 shadow-md">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-indigo-700 dark:text-indigo-400">
                                <Brain className="h-6 w-6" /> AI Health Analysis
                            </CardTitle>
                            <CardDescription>
                                Generate a comprehensive Electronic Medical Record (EMR) summary based on your uploaded documents and symptom logs.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {!emrData ? (
                                <div className="text-center py-8">
                                    <Button
                                        onClick={handleGenerateEMR}
                                        disabled={isGenerating}
                                        size="lg"
                                        className="bg-indigo-600 hover:bg-indigo-700 text-white"
                                    >
                                        {isGenerating ? (
                                            <>
                                                <Activity className="mr-2 h-4 w-4 animate-spin" /> Analyzing Records...
                                            </>
                                        ) : (
                                            <>
                                                <FileStack className="mr-2 h-4 w-4" /> Generate EMR Report
                                            </>
                                        )}
                                    </Button>
                                    <p className="text-xs text-muted-foreground mt-4">
                                        *Processing times may vary based on the number of documents.
                                    </p>
                                </div>
                            ) : (
                                <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4">
                                    <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 whitespace-pre-line leading-relaxed text-sm md:text-base shadow-inner">
                                        {emrData}
                                    </div>
                                    <div className="flex justify-end gap-2">
                                        <Button variant="outline" onClick={() => setEmrData(null)}>
                                            Close
                                        </Button>
                                        <Button onClick={() => window.print()}>
                                            Download PDF
                                        </Button>
                                    </div>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </DashboardLayout>
    );
};

export default PatientDocuments;
