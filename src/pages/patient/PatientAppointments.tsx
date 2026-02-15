import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { CalendarCheck, Send } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const departments = ["General Medicine", "Cardiology", "Neurology", "Orthopedics", "Dermatology", "Emergency"];



const PatientAppointments = () => {
    const { patientProfile } = useAuth();
    const [department, setDepartment] = useState("");
    const [date, setDate] = useState("");
    const [time, setTime] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleBook = () => {
        if (!department || !date || !time) {
            toast.error("Please fill in all fields");
            return;
        }

        setIsSubmitting(true);

        setTimeout(() => {
            // Create record for Receptionist DB
            const existingData = localStorage.getItem("receptionist_records");
            const records = existingData ? JSON.parse(existingData) : [];

            const newRecord = {
                id: `REC${String(records.length + 1).padStart(3, '0')}`,
                patientId: patientProfile?.hospitalId || `PT-${Math.floor(Math.random() * 10000)}`,
                priority: department === "Emergency" || department === "Cardiology" ? "FASTRACK" : "NORMAL",
                domain: department,
                mode: "Patient App", // Source indicator
                staffId: "System Auto",
                arrival: time, // Mapping booking time to arrival for classification view
                status: "Waiting"
            };

            const updatedRecords = [newRecord, ...records];
            localStorage.setItem("receptionist_records", JSON.stringify(updatedRecords));

            // Dispatch event for local updates
            window.dispatchEvent(new Event("local-storage-update"));

            toast.success("Appointment Request Sent", {
                description: "Your request has been sent to the reception classification system.",
                icon: <CalendarCheck className="h-4 w-4 text-green-500" />
            });

            setDepartment("");
            setDate("");
            setTime("");
            setIsSubmitting(false);
        }, 1000);
    };

    return (
        <DashboardLayout>
            <div className="space-y-6 max-w-2xl mx-auto">
                <div>
                    <h1 className="text-2xl font-bold text-foreground">Book Appointment</h1>
                    <p className="text-sm text-muted-foreground">Submit a request to the hospital reception for classification.</p>
                </div>

                <Card className="border-indigo-100 dark:border-indigo-900 shadow-lg">
                    <CardHeader className="bg-indigo-50/50 dark:bg-indigo-950/20">
                        <CardTitle className="text-xl flex items-center gap-2 text-indigo-700 dark:text-indigo-400">
                            <Send className="h-5 w-5" /> New Request
                        </CardTitle>
                        <CardDescription>
                            Select your preferred department and time. Our AI will classify your priority automatically.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6 pt-6">
                        <div className="space-y-2">
                            <Label>Department</Label>
                            <Select value={department} onValueChange={setDepartment}>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select department" />
                                </SelectTrigger>
                                <SelectContent>
                                    {departments.map(d => <SelectItem key={d} value={d}>{d}</SelectItem>)}
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label>Preferred Date</Label>
                                <Input type="date" value={date} onChange={e => setDate(e.target.value)} />
                            </div>
                            <div className="space-y-2">
                                <Label>Preferred Time</Label>
                                <div className="flex gap-2">
                                    <Input
                                        type="text"
                                        placeholder="HH:MM"
                                        className="flex-1"
                                        value={time}
                                        onChange={(e) => {
                                            let val = e.target.value.replace(/[^0-9:]/g, '');
                                            if (val.length === 2 && !val.includes(':')) val += ':';
                                            if (val.length > 5) val = val.slice(0, 5);
                                            setTime(val);
                                        }}
                                        maxLength={5}
                                    />
                                    <Select defaultValue="AM" onValueChange={(val) => setTime(prev => `${prev.split(' ')[0]} ${val}`)}>
                                        <SelectTrigger className="w-[80px]">
                                            <SelectValue placeholder="AM/PM" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="AM">AM</SelectItem>
                                            <SelectItem value="PM">PM</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                        </div>

                        <Button
                            onClick={handleBook}
                            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white"
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? "Sending Request..." : "Submit to Reception"}
                        </Button>
                    </CardContent>
                </Card>
            </div>
        </DashboardLayout>
    );
};

export default PatientAppointments;
