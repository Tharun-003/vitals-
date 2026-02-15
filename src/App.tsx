import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import ProfileSetup from "./pages/patient/ProfileSetup";
import PatientOverview from "./pages/patient/PatientOverview";
import PatientProfile from "./pages/patient/PatientProfile";
import PatientRisk from "./pages/patient/PatientRisk";
import PatientDepartment from "./pages/patient/PatientDepartment";
import PatientMedicines from "./pages/patient/PatientMedicines";
import PatientSymptoms from "./pages/patient/PatientSymptoms";
import PatientAppointments from "./pages/patient/PatientAppointments";
import PatientDocuments from "./pages/patient/PatientDocuments";
import PatientWeeklyReview from "./pages/patient/PatientWeeklyReview";
import PriorityResult from "./pages/receptionist/PriorityResult";
import PriorityHandling from "./pages/receptionist/PriorityHandling";
import ClassificationView from "./pages/receptionist/ClassificationView";
import PatientVerification from "./pages/receptionist/PatientVerification";
import ReceptionistLogin from "./pages/ReceptionistLogin";
import PatientLogin from "./pages/PatientLogin";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AuthProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/receptionist-login" element={<ReceptionistLogin />} />
            <Route path="/patient-login" element={<PatientLogin />} />
            <Route path="/patient/profile-setup" element={<ProfileSetup />} />
            <Route path="/patient/dashboard" element={<PatientOverview />} />
            <Route path="/patient/profile" element={<PatientProfile />} />
            <Route path="/patient/risk" element={<PatientRisk />} />
            <Route path="/patient/department" element={<PatientDepartment />} />
            <Route path="/patient/medicines" element={<PatientMedicines />} />
            <Route path="/patient/symptoms" element={<PatientSymptoms />} />
            <Route path="/patient/appointments" element={<PatientAppointments />} />
            <Route path="/patient/documents" element={<PatientDocuments />} />
            <Route path="/patient/weekly-review" element={<PatientWeeklyReview />} />
            <Route path="/receptionist/priority-result" element={<PriorityResult />} />
            <Route path="/receptionist/handling" element={<PriorityHandling />} />
            <Route path="/receptionist/verify" element={<PatientVerification />} />
            <Route path="/receptionist/classification" element={<ClassificationView />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
