import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AlertTriangle, CheckCircle, ArrowLeft, Save, UserSearch, FileText, Search } from "lucide-react";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const riskDomains = ["Road Accident", "Delivery", "Severe Injury", "Cardiac Emergency", "Breathing Difficulty", "Others"];

const PriorityHandling = () => {
  const [searchParams] = useSearchParams();
  const type = searchParams.get("type") as "fastrack" | "normal";
  const navigate = useNavigate();
  const { toast } = useToast();

  const [emergencyReason, setEmergencyReason] = useState("");
  const [patientId, setPatientId] = useState("");
  const [generatedId, setGeneratedId] = useState("");

  const isFastrack = type === "fastrack";

  useEffect(() => {
    if (isFastrack) {
      const randomPart = Math.floor(10000 + Math.random() * 90000); // 5 digit random
      setGeneratedId(`FT-2026-${randomPart}`);
    }
  }, [isFastrack]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const recordId = `REC${Math.floor(100 + Math.random() * 900)}`; // Simple record ID

    const newRecord = {
      id: recordId,
      patientId: isFastrack ? generatedId : patientId,
      priority: isFastrack ? "FASTRACK" : "NORMAL",
      domain: isFastrack ? emergencyReason : "General Checkup", // Default for Normal if not specified
      mode: isFastrack ? "Manual" : "Pre-Booking Auto",
      staffId: "REC-CURRENT", // Placeholder for actual staff ID
      arrival: timestamp,
      status: "Waiting"
    };

    // Save to localStorage
    const existingRecords = JSON.parse(localStorage.getItem("receptionist_records") || "[]");
    localStorage.setItem("receptionist_records", JSON.stringify([newRecord, ...existingRecords]));

    // Dispatch custom event for same-tab updates
    window.dispatchEvent(new Event("local-storage-update"));

    toast({
      title: isFastrack ? "Emergency Protocol Initiated" : "Check-in Complete",
      description: `Patient ${newRecord.patientId} has been added to the queue.`,
      variant: isFastrack ? "destructive" : "default",
    });

    navigate("/receptionist/classification");
  };

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-4xl space-y-6"> {/* Increased max-width for Normal mode */}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate(-1)}
          className="text-muted-foreground hover:text-foreground pl-0"
        >
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to Assessment
        </Button>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          className="w-full"
        >
          {isFastrack ? (
            <Card className="border-t-4 shadow-md border-t-red-500 max-w-2xl mx-auto">
              <CardHeader className="bg-red-50/50 dark:bg-red-900/10">
                <div className="flex items-center gap-3">
                  <div className="rounded-full p-2 bg-red-100 text-red-600 dark:bg-red-900/30">
                    <AlertTriangle className="h-6 w-6" />
                  </div>
                  <div>
                    <CardTitle className="text-xl">FASTRACK Protocol</CardTitle>
                    <CardDescription>High-risk patient handling. Requires immediate data entry.</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-6">
                <form id="handling-form" onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-4">
                    <div className="p-4 bg-slate-50 dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 flex justify-between items-center">
                      <span className="text-sm font-medium text-slate-500">Auto-Generated ID</span>
                      <span className="text-lg font-mono font-bold text-slate-900 dark:text-white tracking-wider">{generatedId}</span>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-foreground font-medium">Risk Domain</Label>
                      <Select value={emergencyReason} onValueChange={setEmergencyReason} required>
                        <SelectTrigger className="h-11">
                          <SelectValue placeholder="Select primary reason" />
                        </SelectTrigger>
                        <SelectContent>
                          {riskDomains.map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-800 dark:bg-red-900/20 dark:border-red-900/30 dark:text-red-300">
                      <p className="font-semibold flex items-center gap-2"><AlertTriangle className="h-4 w-4" /> Emergency Protocol Active</p>
                      <p className="mt-1 opacity-90">
                        Submitting this form will verify an emergency bed allocation and trigger staff alerts.
                      </p>
                    </div>
                  </div>
                </form>
              </CardContent>
              <CardFooter className="flex justify-between border-t bg-slate-50/50 dark:bg-slate-900/50 px-6 py-4">
                <Button variant="outline" type="button" onClick={() => navigate(-1)}>Cancel</Button>
                <Button type="submit" form="handling-form" className="bg-red-600 hover:bg-red-700 text-white">
                  <Save className="mr-2 h-4 w-4" />
                  Confirm Emergency
                </Button>
              </CardFooter>
            </Card>
          ) : (
            <div className="flex flex-col items-center justify-center py-6 space-y-8">
              <div className="w-full space-y-8">
                <div className="text-center space-y-2">
                  <div className="inline-flex items-center justify-center p-3 rounded-full bg-blue-100 text-blue-600 mb-4 shadow-sm">
                    <UserSearch className="h-8 w-8" />
                  </div>
                  <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Patient Lookup</h2>
                  <p className="text-slate-500 dark:text-slate-400 text-lg max-w-xl mx-auto">
                    Enter patient details to retrieve profile and assign queue token.
                  </p>
                </div>

                <div className="bg-white dark:bg-slate-950 p-8 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800 space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label className="text-base font-medium">Patient Identifier</Label>
                      <div className="relative">
                        <UserSearch className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                        <Input
                          className="pl-10 h-14 text-lg bg-slate-50 dark:bg-slate-900/50"
                          placeholder="Member ID / Phone / Email"
                          value={patientId}
                          onChange={e => setPatientId(e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-base font-medium">Purpose of Visit</Label>
                      <div className="relative">
                        <FileText className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                        <Input
                          className="pl-10 h-14 text-lg bg-slate-50 dark:bg-slate-900/50"
                          placeholder="E.g., Checkup, Report Collection"
                          value={emergencyReason} // Reusing state variable for purpose in Normal mode
                          onChange={e => setEmergencyReason(e.target.value)}
                          required
                        />
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 flex justify-center">
                    <Button
                      type="button"
                      size="lg"
                      onClick={() => navigate(`/receptionist/verify?id=${patientId}&purpose=${emergencyReason}`)}
                      className="h-14 px-8 text-lg bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-600/20 rounded-xl w-full md:w-auto min-w-[200px] transition-all hover:scale-[1.02]"
                      disabled={!patientId || !emergencyReason}
                    >
                      <Search className="mr-2 h-5 w-5" />
                      Fetch Profile
                    </Button>
                  </div>
                </div>


              </div>
            </div>
          )}
        </motion.div>
      </div>
    </DashboardLayout>
  );
};

export default PriorityHandling;
