import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { User, Eye, EyeOff, ArrowLeft, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { motion } from "framer-motion";
import medicalBg from "@/assets/medical-bg.png";

const PatientLogin = () => {
    const navigate = useNavigate();
    const { login } = useAuth();

    const [patEmail, setPatEmail] = useState("");
    const [patPassword, setPatPassword] = useState("");
    const [showPatPass, setShowPatPass] = useState(false);

    const handlePatientLogin = (e: React.FormEvent) => {
        e.preventDefault();
        login("patient", patEmail);

        // Check if user exists in mock DB
        const db = JSON.parse(localStorage.getItem("patient_db") || "[]");
        const existingUser = db.find((u: any) => u.email === patEmail);

        if (existingUser && existingUser.profileComplete) {
            navigate("/patient/profile");
        } else {
            navigate("/patient/profile-setup", { state: { email: patEmail } });
        }
    };

    return (
        <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-background px-4 py-12">
            {/* Background */}
            <img src={medicalBg} alt="" className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.06]" />

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="relative z-10 w-full max-w-md"
            >
                <Button
                    variant="ghost"
                    className="mb-4 pl-0 hover:bg-transparent hover:text-accent"
                    onClick={() => navigate("/")}
                >
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Home
                </Button>

                <div className="medical-card overflow-hidden">
                    <div className="bg-medical-lavender px-6 py-6">
                        <div className="flex flex-col items-center gap-2 text-accent-foreground">
                            <div className="rounded-full bg-white/30 p-3">
                                <User className="h-8 w-8" />
                            </div>
                            <h2 className="text-2xl font-bold">Patient Portal</h2>
                            <p className="text-sm opacity-90">Manage Your Health Journey</p>
                        </div>
                    </div>

                    <form onSubmit={handlePatientLogin} className="space-y-4 p-8">
                        <div className="space-y-2">
                            <Label htmlFor="pat-email">Registered Email</Label>
                            <Input
                                id="pat-email"
                                type="email"
                                placeholder="you@gmail.com"
                                value={patEmail}
                                onChange={e => setPatEmail(e.target.value)}
                                required
                                className="h-11"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="pat-pass">Password</Label>
                            <div className="relative">
                                <Input
                                    id="pat-pass"
                                    type={showPatPass ? "text" : "password"}
                                    placeholder="••••••••"
                                    value={patPassword}
                                    onChange={e => setPatPassword(e.target.value)}
                                    required
                                    className="h-11"
                                />
                                <button
                                    type="button"
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                                    onClick={() => setShowPatPass(!showPatPass)}
                                >
                                    {showPatPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                </button>
                            </div>
                        </div>

                        <Button type="submit" className="w-full h-11 text-lg bg-medical-lavender text-accent-foreground hover:bg-medical-lavender/90 mt-2">
                            Login
                        </Button>

                        <div className="mt-6 flex flex-col gap-4 text-center">
                            <p className="text-sm text-muted-foreground">
                                First time here? <button type="button" className="font-semibold text-medical-lavender hover:underline">Create an account</button>
                            </p>
                            <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground/60">
                                <Heart className="h-3 w-3 fill-current" />
                                <span>Your health data is encrypted and secure</span>
                            </div>
                        </div>
                    </form>
                </div>
            </motion.div>
        </div>
    );
};

export default PatientLogin;
