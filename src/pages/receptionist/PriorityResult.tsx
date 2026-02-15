import { useNavigate } from "react-router-dom";
import DashboardLayout from "@/components/DashboardLayout";
import { AlertTriangle, CheckCircle, ArrowRight, Activity } from "lucide-react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";

const PriorityResult = () => {
  const navigate = useNavigate();

  return (
    <DashboardLayout>
      <div className="flex flex-col items-center justify-center min-h-[calc(100vh-10rem)] py-12 space-y-16">
        {/* Header Section */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-300 text-xs font-medium uppercase tracking-widest mb-4"
          >
            <Activity className="h-3 w-3" />
            <span>Triage System Active</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-5xl md:text-6xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-slate-900 via-slate-700 to-slate-900 dark:from-white dark:via-slate-200 dark:to-white"
          >
            Priority Assessment
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-slate-500 dark:text-slate-400 leading-relaxed max-w-lg mx-auto"
          >
            Evaluate patient condition and assign immediate triage protocols.
          </motion.p>
        </div>

        {/* Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-5xl px-4">
          {/* Fastrack Card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            whileHover={{ scale: 1.02, translateY: -8 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate("/receptionist/handling?type=fastrack")}
            className="group relative cursor-pointer overflow-hidden rounded-[2.5rem] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl shadow-slate-200/50 dark:shadow-black/50 hover:border-red-500/30 hover:shadow-red-500/20 transition-all duration-500"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-red-50/50 via-transparent to-transparent dark:from-red-950/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="relative p-12 flex flex-col items-center text-center h-full justify-between min-h-[420px]">
              <div className="absolute top-8 right-8">
                <div className="h-12 w-12 rounded-full bg-red-50 dark:bg-red-900/10 flex items-center justify-center group-hover:bg-red-500 transition-colors duration-300">
                  <ArrowRight className="h-6 w-6 text-red-500 group-hover:text-white transition-colors" />
                </div>
              </div>

              <div className="mt-8 relative">
                <div className="absolute inset-0 bg-red-100 dark:bg-red-900/20 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                <div className="relative rounded-3xl bg-red-50 p-6 ring-1 ring-red-100 dark:bg-red-900/10 dark:ring-red-900/30 transition-all duration-500 group-hover:scale-110 group-hover:rotate-6">
                  <AlertTriangle className="h-20 w-20 text-red-500 drop-shadow-sm" />
                </div>
              </div>

              <div className="space-y-4 mt-8">
                <h3 className="text-4xl font-bold text-slate-900 dark:text-white group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors">FASTRACK</h3>
                <div className="inline-flex items-center px-3 py-1 rounded-full bg-red-100/50 text-red-700 text-xs font-bold uppercase tracking-wider">
                  Critical Condition
                </div>
                <p className="text-slate-500 dark:text-slate-400 text-lg leading-relaxed font-medium">
                  Immediate attention for <br />trauma & emergencies.
                </p>
              </div>

              <div className="w-full mt-8 h-1 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-red-500 w-0 group-hover:w-full transition-all duration-700 ease-out" />
              </div>
            </div>
          </motion.div>

          {/* Normal Card */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            whileHover={{ scale: 1.02, translateY: -8 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate("/receptionist/handling?type=normal")}
            className="group relative cursor-pointer overflow-hidden rounded-[2.5rem] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl shadow-slate-200/50 dark:shadow-black/50 hover:border-blue-500/30 hover:shadow-blue-500/20 transition-all duration-500"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 via-transparent to-transparent dark:from-blue-950/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="relative p-12 flex flex-col items-center text-center h-full justify-between min-h-[420px]">
              <div className="absolute top-8 right-8">
                <div className="h-12 w-12 rounded-full bg-blue-50 dark:bg-blue-900/10 flex items-center justify-center group-hover:bg-blue-500 transition-colors duration-300">
                  <ArrowRight className="h-6 w-6 text-blue-500 group-hover:text-white transition-colors" />
                </div>
              </div>

              <div className="mt-8 relative">
                <div className="absolute inset-0 bg-blue-100 dark:bg-blue-900/20 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                <div className="relative rounded-3xl bg-blue-50 p-6 ring-1 ring-blue-100 dark:bg-blue-900/10 dark:ring-blue-900/30 transition-all duration-500 group-hover:scale-110 group-hover:-rotate-6">
                  <CheckCircle className="h-20 w-20 text-blue-500 drop-shadow-sm" />
                </div>
              </div>

              <div className="space-y-4 mt-8">
                <h3 className="text-4xl font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">NORMAL</h3>
                <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-100/50 text-blue-700 text-xs font-bold uppercase tracking-wider">
                  Standard Admission
                </div>
                <p className="text-slate-500 dark:text-slate-400 text-lg leading-relaxed font-medium">
                  Routine checkups & <br />scheduled visits.
                </p>
              </div>

              <div className="w-full mt-8 h-1 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-blue-500 w-0 group-hover:w-full transition-all duration-700 ease-out" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default PriorityResult;
