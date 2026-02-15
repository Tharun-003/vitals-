import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Shield, Eye, EyeOff, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { motion } from "framer-motion";
import medicalBg from "@/assets/medical-bg.png";

const ReceptionistLogin = () => {
    const navigate = useNavigate();
    const { login } = useAuth();

    const [recEmail, setRecEmail] = useState("");
    const [recPassword, setRecPassword] = useState("");
    const [showRecPass, setShowRecPass] = useState(false);

    const handleReceptionistLogin = (e: React.FormEvent) => {
        e.preventDefault();
        login("receptionist", recEmail, recEmail.split("@")[0].toUpperCase());
        navigate("/receptionist/priority-result");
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
                    className="mb-4 pl-0 hover:bg-transparent hover:text-primary"
                    onClick={() => navigate("/")}
                >
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Home
                </Button>

                <div className="medical-card overflow-hidden">
                    <div className="medical-gradient px-6 py-6">
                        <div className="flex flex-col items-center gap-2 text-primary-foreground">
                            <div className="rounded-full bg-white/20 p-3">
                                <Shield className="h-8 w-8" />
                            </div>
                            <h2 className="text-2xl font-bold">Receptionist Portal</h2>
                            <p className="text-sm opacity-90">Secure Access for Hospital Staff</p>
                        </div>
                    </div>

                    <form onSubmit={handleReceptionistLogin} className="space-y-4 p-8">
                        <div className="space-y-2">
                            <Label htmlFor="rec-email">Staff ID or Hospital Email</Label>
                            <Input
                                id="rec-email"
                                placeholder="staff@medicare.com"
                                value={recEmail}
                                onChange={e => setRecEmail(e.target.value)}
                                required
                                className="h-11"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="rec-pass">Password</Label>
                            <div className="relative">
                                <Input
                                    id="rec-pass"
                                    type={showRecPass ? "text" : "password"}
                                    placeholder="••••••••"
                                    value={recPassword}
                                    onChange={e => setRecPassword(e.target.value)}
                                    required
                                    className="h-11"
                                />
                                <button
                                    type="button"
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                                    onClick={() => setShowRecPass(!showRecPass)}
                                >
                                    {showRecPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                </button>
                            </div>
                        </div>

                        <Button type="submit" className="w-full text-lg h-11 bg-primary hover:bg-primary/90 mt-2">
                            Login to Dashboard
                        </Button>

                        <div className="relative my-4">
                            <div className="absolute inset-0 flex items-center">
                                <span className="w-full border-t" />
                            </div>
                            <div className="relative flex justify-center text-xs uppercase">
                                <span className="bg-card px-2 text-muted-foreground">Authorized Access Only</span>
                            </div>
                        </div>

                        <p className="text-center text-xs text-muted-foreground">
                            By logging in, you agree to the hospital's data privacy & security protocols.
                        </p>
                    </form>
                </div>
            </motion.div>
        </div>
    );
};

export default ReceptionistLogin;
