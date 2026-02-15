import { useNavigate } from "react-router-dom";
import { Activity, Shield, User, ChevronRight, Stethoscope, HeartPulse } from "lucide-react";
import { motion } from "framer-motion";
import medicalBg from "@/assets/medical-bg.png";
import { Button } from "@/components/ui/button";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-background px-4 py-12 selection:bg-primary/20">
      {/* Background Decorative Elements */}
      <img
        src={medicalBg}
        alt=""
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.03]"
      />
      <div className="absolute top-0 right-0 h-96 w-96 translate-x-1/2 -translate-y-1/2 rounded-full bg-medical-blue/20 blur-3xl filter" />
      <div className="absolute bottom-0 left-0 h-96 w-96 -translate-x-1/2 translate-y-1/2 rounded-full bg-medical-green/20 blur-3xl filter" />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative z-10 mb-16 text-center max-w-2xl mx-auto"
      >
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl medical-gradient shadow-xl ring-4 ring-white/50">
          <Activity className="h-10 w-10 text-primary-foreground animate-pulse" />
        </div>
        <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl md:text-6xl mb-4 bg-clip-text text-transparent bg-gradient-to-r from-medical-blue to-medical-lavender">
          VITALS
        </h1>
        <p className="text-xl font-medium text-muted-foreground/80 tracking-wide">
          Smarter Healthcare. Faster Vitals. Better Lives.
        </p>
      </motion.div>

      {/* Login Navigation Cards */}
      <div className="relative z-10 grid w-full max-w-4xl gap-8 sm:grid-cols-2 px-4">
        {/* Receptionist Card */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          whileHover={{ y: -5, transition: { duration: 0.2 } }}
          className="group relative overflow-hidden rounded-2xl border border-border bg-card/50 shadow-lg backdrop-blur-sm transition-all hover:shadow-2xl hover:border-primary/50 cursor-pointer"
          onClick={() => navigate("/receptionist-login")}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-white/0 opacity-0 transition-opacity group-hover:opacity-100" />

          <div className="relative p-8 flex flex-col items-center text-center space-y-6">
            <div className="rounded-full bg-medical-blue/10 p-5 ring-1 ring-medical-blue/20 transition-all group-hover:bg-medical-blue group-hover:text-white">
              <Shield className="h-10 w-10 text-medical-blue transition-colors group-hover:text-white" />
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-foreground">Receptionist Portal</h2>
              <p className="text-muted-foreground">Access patient records, manage appointments, and handle hospital administration.</p>
            </div>

            <Button
              className="w-full mt-4 group-hover:bg-medical-blue group-hover:text-white"
              variant="outline"
            >
              Login as Staff <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </motion.div>

        {/* Patient Card */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          whileHover={{ y: -5, transition: { duration: 0.2 } }}
          className="group relative overflow-hidden rounded-2xl border border-border bg-card/50 shadow-lg backdrop-blur-sm transition-all hover:shadow-2xl hover:border-medical-lavender/50 cursor-pointer"
          onClick={() => navigate("/patient-login")}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-white/0 opacity-0 transition-opacity group-hover:opacity-100" />

          <div className="relative p-8 flex flex-col items-center text-center space-y-6">
            <div className="rounded-full bg-medical-lavender/10 p-5 ring-1 ring-medical-lavender/20 transition-all group-hover:bg-medical-lavender group-hover:text-white">
              <User className="h-10 w-10 text-medical-lavender transition-colors group-hover:text-white" />
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-foreground">Patient Portal</h2>
              <p className="text-muted-foreground">View your medical history, book appointments, and check test results.</p>
            </div>

            <Button
              className="w-full mt-4 border-medical-lavender/20 text-foreground group-hover:bg-medical-lavender group-hover:text-white group-hover:border-transparent"
              variant="outline"
            >
              Login as Patient <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Footer Features */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.5 }}
        className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-center max-w-4xl w-full px-6"
      >
        <div className="flex flex-col items-center gap-2">
          <div className="bg-green-100 p-2 rounded-lg text-green-600">
            <Stethoscope size={20} />
          </div>
          <h3 className="font-semibold">Smart Triage</h3>
          <p className="text-xs text-muted-foreground">AI-powered patient prioritization</p>
        </div>
        <div className="flex flex-col items-center gap-2">
          <div className="bg-blue-100 p-2 rounded-lg text-blue-600">
            <HeartPulse size={20} />
          </div>
          <h3 className="font-semibold">Real-time Vitals</h3>
          <p className="text-xs text-muted-foreground">Instant health monitoring</p>
        </div>
        <div className="flex flex-col items-center gap-2">
          <div className="bg-purple-100 p-2 rounded-lg text-purple-600">
            <Activity size={20} />
          </div>
          <h3 className="font-semibold">Analytics</h3>
          <p className="text-xs text-muted-foreground">Data-driven healthcare insights</p>
        </div>
      </motion.div>
    </div>
  );
};

export default Index;
