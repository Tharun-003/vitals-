import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Upload, FileText, X } from "lucide-react";
import { motion } from "framer-motion";
import AppHeader from "@/components/AppHeader";

const ProfileSetup = () => {
  const navigate = useNavigate();
  const { setPatientProfile } = useAuth();
  const [form, setForm] = useState({ hospitalId: "", fullName: "", age: "", dob: "", gender: "", phone: "", bloodGroup: "" });
  const [files, setFiles] = useState<File[]>([]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) setFiles(prev => [...prev, ...Array.from(e.target.files!)]);
  };

  const removeFile = (idx: number) => setFiles(prev => prev.filter((_, i) => i !== idx));

  const { state } = useLocation();
  const email = state?.email;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Save to mock DB
    const db = JSON.parse(localStorage.getItem("patient_db") || "[]");
    const fileMetadata = files.map(f => ({ name: f.name, type: f.type, size: f.size }));

    // Simulate AI Extraction from PDF
    let healthData = undefined;
    if (files.length > 0) {
      healthData = {
        vitals: {
          height: "178 cm",
          weight: "74 kg",
          bmi: "23.4",
          bp: "118/78",
          heartRate: "70 bpm",
          sugar: "92 mg/dL",
          spo2: "99%"
        },
        history: ["Hypertension (Controlled)", "Vitamin D Deficiency"]
      };
    }

    const newProfile = { ...form, email, files: fileMetadata, healthData, profileComplete: true };

    // Update or add
    const existingIndex = db.findIndex((u: any) => u.email === email);
    if (existingIndex >= 0) {
      db[existingIndex] = { ...db[existingIndex], ...newProfile };
    } else {
      db.push(newProfile);
    }

    localStorage.setItem("patient_db", JSON.stringify(db));

    setPatientProfile(newProfile);
    navigate("/patient/profile");
  };

  const update = (key: string, val: string) => setForm(prev => ({ ...prev, [key]: val }));

  return (
    <div className="min-h-screen bg-background">
      <AppHeader />
      <div className="container max-w-2xl py-8">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="medical-card p-8">
          <h1 className="mb-1 text-2xl font-bold text-foreground">Complete Your Profile</h1>
          <p className="mb-6 text-sm text-muted-foreground">Please fill in your medical details to continue</p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label>Hospital Patient ID</Label>
                <Input placeholder="HSP1001" value={form.hospitalId} onChange={e => update("hospitalId", e.target.value)} required />
              </div>
              <div className="space-y-1.5">
                <Label>Full Name</Label>
                <Input placeholder="John Doe" value={form.fullName} onChange={e => update("fullName", e.target.value)} required />
              </div>
              <div className="space-y-1.5">
                <Label>Age</Label>
                <Input type="number" placeholder="32" value={form.age} onChange={e => update("age", e.target.value)} required />
              </div>
              <div className="space-y-1.5">
                <Label>Date of Birth</Label>
                <Input type="date" value={form.dob} onChange={e => update("dob", e.target.value)} required />
              </div>
              <div className="space-y-1.5">
                <Label>Gender</Label>
                <Select onValueChange={v => update("gender", v)} required>
                  <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="female">Female</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>Phone Number</Label>
                <Input type="tel" placeholder="+91 98765 43210" value={form.phone} onChange={e => update("phone", e.target.value)} required />
              </div>
              <div className="space-y-1.5 sm:col-span-2">
                <Label>Blood Group</Label>
                <Select onValueChange={v => update("bloodGroup", v)} required>
                  <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                  <SelectContent>
                    {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map(bg => (
                      <SelectItem key={bg} value={bg}>{bg}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* File Upload */}
            <div className="space-y-2">
              <Label>Medical Documents</Label>
              <label className="flex cursor-pointer flex-col items-center gap-2 rounded-xl border-2 border-dashed border-border bg-secondary/50 p-6 transition-colors hover:border-primary/40">
                <Upload className="h-8 w-8 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">Drop files or click to upload (PDF, EHR, EMR)</span>
                <input type="file" className="hidden" multiple accept=".pdf,.doc,.docx" onChange={handleFileChange} />
              </label>
              {files.length > 0 && (
                <div className="space-y-2 pt-2">
                  {files.map((f, i) => (
                    <div key={i} className="flex items-center gap-2 rounded-lg bg-secondary px-3 py-2 text-sm">
                      <FileText className="h-4 w-4 text-medical-blue" />
                      <span className="flex-1 truncate text-foreground">{f.name}</span>
                      <button type="button" onClick={() => removeFile(i)} className="text-muted-foreground hover:text-destructive">
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <Button type="submit" className="w-full">Save Profile & Continue</Button>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default ProfileSetup;
