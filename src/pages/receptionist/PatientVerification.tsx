import { useNavigate, useSearchParams } from "react-router-dom";
import { useState, useEffect } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { CheckCircle, XCircle, User, Calendar, Phone, Mail, FileText, ArrowLeft } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";

const PatientVerification = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const { toast } = useToast();

    const patientId = searchParams.get("id") || "UNKNOWN";
    const purpose = searchParams.get("purpose") || "General Visit";

    const [patientData, setPatientData] = useState<any>(null);

    useEffect(() => {
        const fetchPatientDetails = () => {
            const db = JSON.parse(localStorage.getItem("patient_db") || "[]");
            const foundPatient = db.find((p: any) =>
                p.hospitalId?.toLowerCase() === patientId.toLowerCase() ||
                p.email?.toLowerCase() === patientId.toLowerCase() ||
                p.phone === patientId
            );

            if (foundPatient) {
                setPatientData({
                    name: foundPatient.fullName,
                    age: foundPatient.age,
                    gender: foundPatient.gender,
                    bloodGroup: foundPatient.bloodGroup,
                    phone: foundPatient.phone,
                    email: foundPatient.email,
                    lastVisit: "Unknown", // Not currently tracking visit history in this DB
                    insurance: "Active (BlueCross)", // Mock/Default
                    history: foundPatient.healthData?.history || ["No records found"]
                });
                toast({ description: "Patient record found." });
            } else {
                // Fallback / Not Found handling
                setPatientData({
                    name: "Unknown / New Patient",
                    age: "--",
                    gender: "--",
                    bloodGroup: "--",
                    phone: "--",
                    email: patientId.includes("@") ? patientId : "--", // If they searched by email, show it
                    lastVisit: "--",
                    insurance: "Verification Pending",
                    history: []
                });
                toast({ variant: "destructive", description: "Patient not found in database. Proceeding as new." });
            }
        };

        fetchPatientDetails();
    }, [patientId]);

    if (!patientData) return null; // Loading state

    const handleConfirm = () => {
        const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        const recordId = `REC${Math.floor(100 + Math.random() * 900)}`;

        const newRecord = {
            id: recordId,
            patientId: patientId,
            priority: "NORMAL",
            domain: purpose,
            mode: "Pre-Booking Auto",
            staffId: "REC-CURRENT",
            arrival: timestamp,
            status: "Waiting"
        };

        // Save to localStorage
        const existingRecords = JSON.parse(localStorage.getItem("receptionist_records") || "[]");
        localStorage.setItem("receptionist_records", JSON.stringify([newRecord, ...existingRecords]));

        // Dispatch event
        window.dispatchEvent(new Event("local-storage-update"));

        toast({
            title: "Patient Checked In",
            description: `${patientData.name} added to the queue for ${purpose}.`,
        });

        navigate("/receptionist/classification");
    };

    return (
        <DashboardLayout>
            <div className="flex flex-col items-center justify-center min-h-[80vh] p-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="w-full max-w-4xl"
                >
                    <Button variant="ghost" className="mb-6" onClick={() => navigate(-1)}>
                        <ArrowLeft className="mr-2 h-4 w-4" /> Back to Search
                    </Button>

                    <div className="grid md:grid-cols-3 gap-6">
                        {/* Profile Card */}
                        <Card className="md:col-span-1 border-t-4 border-t-blue-500 shadow-lg">
                            <CardHeader className="text-center pb-4">
                                <div className="mx-auto w-24 h-24 rounded-full bg-slate-100 dark:bg-slate-800 mb-4 overflow-hidden ring-4 ring-blue-50 dark:ring-blue-900/20">
                                    <Avatar className="w-full h-full">
                                        <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${patientId}`} />
                                        <AvatarFallback className="text-2xl">AM</AvatarFallback>
                                    </Avatar>
                                </div>
                                <CardTitle className="text-xl">{patientData.name}</CardTitle>
                                <CardDescription className="font-mono text-xs mt-1">{patientId}</CardDescription>
                                <div className="mt-3">
                                    <Badge variant="secondary" className="bg-green-100 text-green-700 hover:bg-green-100">
                                        {patientData.insurance}
                                    </Badge>
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-4 text-sm">
                                <div className="flex justify-between py-2 border-b">
                                    <span className="text-muted-foreground">Age/Gender</span>
                                    <span className="font-medium">{patientData.age} / {patientData.gender}</span>
                                </div>
                                <div className="flex justify-between py-2 border-b">
                                    <span className="text-muted-foreground">Blood Group</span>
                                    <span className="font-medium">{patientData.bloodGroup}</span>
                                </div>
                                <div className="flex justify-between py-2">
                                    <span className="text-muted-foreground">Last Visit</span>
                                    <span className="font-medium">{patientData.lastVisit}</span>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Confirmation Details */}
                        <Card className="md:col-span-2 shadow-lg">
                            <CardHeader>
                                <CardTitle>Confirm Check-In Details</CardTitle>
                                <CardDescription>Review the visit details before adding to the queue.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label className="text-xs font-semibold uppercase text-muted-foreground">Contact Info</label>
                                        <div className="flex items-center gap-2 text-sm">
                                            <Phone className="h-4 w-4 text-slate-400" /> {patientData.phone}
                                        </div>
                                        <div className="flex items-center gap-2 text-sm">
                                            <Mail className="h-4 w-4 text-slate-400" /> {patientData.email}
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-semibold uppercase text-muted-foreground">Medical History</label>
                                        <div className="flex flex-wrap gap-2">
                                            {patientData.history.map(h => (
                                                <Badge key={h} variant="outline" className="text-slate-600">
                                                    {h}
                                                </Badge>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <div className="rounded-lg bg-blue-50/50 dark:bg-blue-900/10 p-4 border border-blue-100 dark:border-blue-900/30">
                                    <label className="text-xs font-semibold uppercase text-blue-600 dark:text-blue-400 mb-2 block">
                                        Current Visit Purpose
                                    </label>
                                    <div className="text-lg font-medium text-slate-900 dark:text-white flex items-center gap-2">
                                        <FileText className="h-5 w-5 text-blue-500" />
                                        {purpose}
                                    </div>
                                </div>
                            </CardContent>
                            <CardFooter className="flex justify-end gap-3 pt-4 border-t bg-slate-50/50 dark:bg-slate-900/50">
                                <Button variant="outline" onClick={() => navigate(-1)}>
                                    <XCircle className="mr-2 h-4 w-4" /> Cancel
                                </Button>
                                <Button onClick={handleConfirm} className="bg-blue-600 hover:bg-blue-700 min-w-[140px]">
                                    <CheckCircle className="mr-2 h-4 w-4" /> Confirm & Queue
                                </Button>
                            </CardFooter>
                        </Card>
                    </div>
                </motion.div>
            </div>
        </DashboardLayout>
    );
};

export default PatientVerification;
