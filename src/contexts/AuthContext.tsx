import React, { createContext, useContext, useState, ReactNode } from "react";

export type UserRole = "patient" | "receptionist" | null;

export interface PatientProfile {
  hospitalId: string;
  fullName: string;
  age: string;
  dob: string;
  gender: string;
  phone: string;
  bloodGroup: string;
  files?: { name: string; type: string; size: number }[];
  healthData?: {
    vitals: { height: string; weight: string; bmi: string; bp: string; heartRate: string; sugar: string; spo2: string };
    history: string[];
  };
  profileComplete: boolean;
}

interface AuthContextType {
  isAuthenticated: boolean;
  role: UserRole;
  email: string;
  staffId: string;
  patientProfile: PatientProfile | null;
  login: (role: UserRole, email: string, staffId?: string) => void;
  logout: () => void;
  setPatientProfile: (profile: PatientProfile) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [role, setRole] = useState<UserRole>(null);
  const [email, setEmail] = useState("");
  const [staffId, setStaffId] = useState("");
  const [patientProfile, setPatientProfileState] = useState<PatientProfile | null>(null);

  const login = (r: UserRole, e: string, sid?: string) => {
    setIsAuthenticated(true);
    setRole(r);
    setEmail(e);
    if (sid) setStaffId(sid);
  };

  const logout = () => {
    setIsAuthenticated(false);
    setRole(null);
    setEmail("");
    setStaffId("");
    setPatientProfileState(null);
  };

  const setPatientProfile = (profile: PatientProfile) => {
    setPatientProfileState(profile);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, role, email, staffId, patientProfile, login, logout, setPatientProfile }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
