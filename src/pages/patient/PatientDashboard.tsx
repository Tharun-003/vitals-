import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import AppHeader from "@/components/AppHeader";
import RiskBadge from "@/components/RiskBadge";
import StatCard from "@/components/StatCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  User, Heart, Activity, Stethoscope, Calendar, Upload, FileText,
  MessageCircle, Mic, Send, Bot, X, Brain, Pill, Building2
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from "recharts";

const riskData = [
  { week: "W1", score: 35 }, { week: "W2", score: 42 }, { week: "W3", score: 38 },
  { week: "W4", score: 55 }, { week: "W5", score: 48 }, { week: "W6", score: 40 },
];

const departments = ["General Medicine", "Cardiology", "Neurology", "Orthopedics", "Dermatology", "Emergency"];
const doctors = ["Dr. Sarah Chen", "Dr. Michael Park", "Dr. Aisha Rahman", "Dr. James Wilson", "Dr. Priya Sharma"];
const timeSlots = ["09:00 AM", "10:00 AM", "11:00 AM", "02:00 PM", "03:00 PM", "04:00 PM"];

const PatientDashboard = () => {
  const { patientProfile } = useAuth();
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<{ role: "user" | "assistant"; content: string }[]>([
    { role: "assistant", content: "Hello! I'm your VITALS AI assistant. How can I help you today?" }
  ]);
  const [chatInput, setChatInput] = useState("");
  const [symptomInput, setSymptomInput] = useState("");

  const profile = patientProfile || {
    hospitalId: "HSP1001", fullName: "John Doe", age: "32",
    dob: "1993-05-15", gender: "Male", phone: "+1 234 567 890", bloodGroup: "O+",
  };

  const sendChat = () => {
    if (!chatInput.trim()) return;
    setChatMessages(prev => [...prev, { role: "user", content: chatInput }]);
    setTimeout(() => {
      setChatMessages(prev => [...prev, {
        role: "assistant",
        content: "Based on your profile and medical history, I'd recommend consulting with a specialist. Would you like me to help you book an appointment?"
      }]);
    }, 800);
    setChatInput("");
  };

  return (
    <div className="min-h-screen bg-background">
      <AppHeader />
      <div className="container py-6">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-2xl font-bold text-foreground">Patient Dashboard</h1>
          <p className="text-sm text-muted-foreground">Welcome back, {profile.fullName}</p>
        </motion.div>

        {/* Stats Row */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard title="Patient ID" value={profile.hospitalId} icon={User} color="blue" />
          <StatCard title="Blood Group" value={profile.bloodGroup} icon={Heart} color="red" />
          <StatCard title="Risk Level" value="Medium" icon={Activity} color="yellow" />
          <StatCard title="Appointments" value={2} icon={Calendar} color="lavender" />
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="overview" className="mt-6">
          <TabsList className="w-full justify-start bg-secondary">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="symptoms">Symptoms & AI</TabsTrigger>
            <TabsTrigger value="appointments">Appointments</TabsTrigger>
            <TabsTrigger value="documents">Documents</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="mt-4 space-y-6">
            <div className="grid gap-6 lg:grid-cols-2">
              {/* Profile Card */}
              <div className="medical-card p-6">
                <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-foreground">
                  <User className="h-5 w-5 text-medical-blue" /> Profile
                </h3>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  {[
                    ["Hospital ID", profile.hospitalId],
                    ["Full Name", profile.fullName],
                    ["Age", profile.age],
                    ["Gender", profile.gender],
                    ["Blood Group", profile.bloodGroup],
                    ["Phone", profile.phone],
                  ].map(([label, val]) => (
                    <div key={label}>
                      <span className="text-muted-foreground">{label}</span>
                      <p className="font-medium text-foreground">{val}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Risk Analysis */}
              <div className="medical-card p-6">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="flex items-center gap-2 text-lg font-semibold text-foreground">
                    <Brain className="h-5 w-5 text-medical-yellow" /> AI Risk Analysis
                  </h3>
                  <RiskBadge level="medium" />
                </div>
                <p className="mb-4 text-sm text-muted-foreground">
                  Your health indicators suggest moderate attention needed. Regular monitoring recommended.
                </p>
                <div className="h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={riskData}>
                      <defs>
                        <linearGradient id="riskGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="hsl(40, 90%, 55%)" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="hsl(40, 90%, 55%)" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" />
                      <XAxis dataKey="week" fontSize={12} stroke="hsl(220, 10%, 50%)" />
                      <YAxis fontSize={12} stroke="hsl(220, 10%, 50%)" />
                      <Tooltip />
                      <Area type="monotone" dataKey="score" stroke="hsl(40, 90%, 55%)" fill="url(#riskGrad)" strokeWidth={2} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Department Recommendation */}
              <div className="medical-card p-6">
                <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-foreground">
                  <Building2 className="h-5 w-5 text-medical-lavender" /> Recommended Department
                </h3>
                <div className="rounded-lg bg-medical-lavender-light p-4">
                  <p className="font-semibold text-foreground">General Medicine</p>
                  <p className="mt-1 text-sm text-muted-foreground">Based on your symptoms and medical history, a general consultation is recommended.</p>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {departments.map(d => (
                    <span key={d} className="rounded-full bg-secondary px-3 py-1 text-xs text-secondary-foreground">{d}</span>
                  ))}
                </div>
              </div>

              {/* Medicine Suggestions */}
              <div className="medical-card p-6">
                <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-foreground">
                  <Pill className="h-5 w-5 text-medical-green" /> Medicine Suggestions
                </h3>
                <div className="space-y-3">
                  {[
                    { name: "Paracetamol 500mg", note: "For fever and mild pain" },
                    { name: "Cetirizine 10mg", note: "For allergy symptoms" },
                    { name: "Vitamin D3", note: "Supplement based on your reports" },
                  ].map(med => (
                    <div key={med.name} className="flex items-start gap-3 rounded-lg bg-medical-green-light p-3">
                      <Pill className="mt-0.5 h-4 w-4 text-medical-green" />
                      <div>
                        <p className="text-sm font-medium text-foreground">{med.name}</p>
                        <p className="text-xs text-muted-foreground">{med.note}</p>
                      </div>
                    </div>
                  ))}
                  <p className="text-xs text-muted-foreground">⚠️ AI suggestions only. Consult your doctor before taking medication.</p>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="symptoms" className="mt-4">
            <div className="medical-card p-6">
              <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold">
                <Stethoscope className="h-5 w-5 text-medical-blue" /> Describe Your Symptoms
              </h3>
              <div className="flex gap-2">
                <Input
                  placeholder="E.g., headache, fatigue, chest pain..."
                  value={symptomInput}
                  onChange={e => setSymptomInput(e.target.value)}
                  className="flex-1"
                />
                <Button variant="outline" size="icon"><Mic className="h-4 w-4" /></Button>
                <Button><Send className="h-4 w-4" /></Button>
              </div>
              <p className="mt-3 text-xs text-muted-foreground">AI will analyze your symptoms against your medical history and suggest the best course of action.</p>
            </div>
          </TabsContent>

          <TabsContent value="appointments" className="mt-4">
            <div className="medical-card p-6">
              <h3 className="mb-4 text-lg font-semibold text-foreground">Book an Appointment</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label>Department</Label>
                  <Select><SelectTrigger><SelectValue placeholder="Select department" /></SelectTrigger>
                    <SelectContent>{departments.map(d => <SelectItem key={d} value={d}>{d}</SelectItem>)}</SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label>Doctor</Label>
                  <Select><SelectTrigger><SelectValue placeholder="Select doctor" /></SelectTrigger>
                    <SelectContent>{doctors.map(d => <SelectItem key={d} value={d}>{d}</SelectItem>)}</SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label>Date</Label>
                  <Input type="date" />
                </div>
                <div className="space-y-1.5">
                  <Label>Time Slot</Label>
                  <Select><SelectTrigger><SelectValue placeholder="Select time" /></SelectTrigger>
                    <SelectContent>{timeSlots.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}</SelectContent>
                  </Select>
                </div>
              </div>
              <Button className="mt-4 w-full sm:w-auto">Book Appointment</Button>
            </div>

            <div className="medical-card mt-6 p-6">
              <h3 className="mb-4 text-lg font-semibold text-foreground">Upcoming Appointments</h3>
              <div className="space-y-3">
                {[
                  { dept: "Cardiology", doctor: "Dr. Sarah Chen", date: "Feb 20, 2026", time: "10:00 AM" },
                  { dept: "General Medicine", doctor: "Dr. James Wilson", date: "Feb 25, 2026", time: "02:00 PM" },
                ].map((apt, i) => (
                  <div key={i} className="flex items-center justify-between rounded-lg bg-secondary p-4">
                    <div>
                      <p className="font-medium text-foreground">{apt.dept}</p>
                      <p className="text-sm text-muted-foreground">{apt.doctor}</p>
                    </div>
                    <div className="text-right text-sm">
                      <p className="font-medium text-foreground">{apt.date}</p>
                      <p className="text-muted-foreground">{apt.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="documents" className="mt-4">
            <div className="medical-card p-6">
              <h3 className="mb-4 text-lg font-semibold text-foreground">Upload Medical Documents</h3>
              <label className="flex cursor-pointer flex-col items-center gap-2 rounded-xl border-2 border-dashed border-border bg-secondary/50 p-8 transition-colors hover:border-primary/40">
                <Upload className="h-10 w-10 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">Drop files or click to upload</span>
                <input type="file" className="hidden" multiple accept=".pdf,.doc,.docx" />
              </label>

              <h4 className="mb-3 mt-6 font-medium text-foreground">Previous Uploads</h4>
              <div className="space-y-2">
                {[
                  { name: "Blood_Test_Report.pdf", date: "Jan 15, 2026" },
                  { name: "X-Ray_Chest.pdf", date: "Dec 10, 2025" },
                  { name: "Prescription_Dr_Chen.pdf", date: "Nov 28, 2025" },
                ].map((doc, i) => (
                  <div key={i} className="flex items-center gap-3 rounded-lg bg-secondary p-3 text-sm">
                    <FileText className="h-4 w-4 text-medical-blue" />
                    <span className="flex-1 text-foreground">{doc.name}</span>
                    <span className="text-muted-foreground">{doc.date}</span>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Floating Chatbot */}
      <AnimatePresence>
        {chatOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-20 right-4 z-50 w-80 overflow-hidden rounded-2xl border border-border bg-card sm:w-96"
            style={{ boxShadow: "var(--shadow-elevated)" }}
          >
            <div className="medical-gradient flex items-center justify-between px-4 py-3">
              <div className="flex items-center gap-2 text-primary-foreground">
                <Bot className="h-5 w-5" />
                <span className="font-semibold">VITALS AI Chat</span>
              </div>
              <button onClick={() => setChatOpen(false)} className="text-primary-foreground/80 hover:text-primary-foreground">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="h-72 space-y-3 overflow-y-auto p-4">
              {chatMessages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[80%] rounded-xl px-3 py-2 text-sm ${msg.role === "user"
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground"
                    }`}>
                    {msg.content}
                  </div>
                </div>
              ))}
            </div>
            <div className="flex items-center gap-2 border-t border-border p-3">
              <Input
                placeholder="Ask anything..."
                value={chatInput}
                onChange={e => setChatInput(e.target.value)}
                onKeyDown={e => e.key === "Enter" && sendChat()}
                className="flex-1 text-sm"
              />
              <Button size="icon" variant="ghost"><Mic className="h-4 w-4" /></Button>
              <Button size="icon" onClick={sendChat}><Send className="h-4 w-4" /></Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setChatOpen(!chatOpen)}
        className="fixed bottom-4 right-4 z-50 flex h-14 w-14 items-center justify-center rounded-full medical-gradient shadow-lg"
      >
        <MessageCircle className="h-6 w-6 text-primary-foreground" />
      </motion.button>
    </div>
  );
};

export default PatientDashboard;
