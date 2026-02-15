import { useState, useEffect } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { useAuth } from "@/contexts/AuthContext";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Users, AlertTriangle, CheckCircle, Clock, Search, Filter, ArrowUpRight, ArrowDownRight, MoreHorizontal, FileText, ArrowUpDown } from "lucide-react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";

const initialMockData = [
  { id: "REC001", patientId: "FT-2026-10293", priority: "FASTRACK" as const, domain: "Cardiac Emergency", mode: "Manual", staffId: "REC01", arrival: "09:15 AM", status: "Waiting" as const },
  { id: "REC002", patientId: "HSP1001", priority: "NORMAL" as const, domain: "General Checkup", mode: "Pre-Booking Auto", staffId: "System Auto", arrival: "10:00 AM", status: "Redirected" as const },
  { id: "REC003", patientId: "FT-2026-58201", priority: "FASTRACK" as const, domain: "Road Accident", mode: "Manual", staffId: "REC01", arrival: "10:22 AM", status: "Waiting" as const },
  { id: "REC004", patientId: "HSP1042", priority: "NORMAL" as const, domain: "Follow-up", mode: "Pre-Booking Auto", staffId: "System Auto", arrival: "11:00 AM", status: "Completed" as const },
];

const ClassificationView = () => {
  const { staffId } = useAuth();
  const [data, setData] = useState<typeof initialMockData>([]);

  // Filters
  const [search, setSearch] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [domainFilter, setDomainFilter] = useState("all");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");

  useEffect(() => {
    const loadData = () => {
      const storedData = localStorage.getItem("receptionist_records");
      if (storedData) {
        setData(JSON.parse(storedData));
      } else {
        setData(initialMockData);
        localStorage.setItem("receptionist_records", JSON.stringify(initialMockData));
      }
    };

    loadData();

    // Listen for storage events (cross-tab)
    window.addEventListener("storage", loadData);

    // Listen for custom events (same-tab)
    window.addEventListener("local-storage-update", loadData);

    // Reload on focus (in case of navigation back without unmount)
    window.addEventListener("focus", loadData);

    return () => {
      window.removeEventListener("storage", loadData);
      window.removeEventListener("local-storage-update", loadData);
      window.removeEventListener("focus", loadData);
    };
  }, []);

  const uniqueDomains = Array.from(new Set(data.map(r => r.domain)));

  const filtered = data
    .filter(r => {
      const matchesSearch = r.patientId.toLowerCase().includes(search.toLowerCase());
      const matchesPriority = priorityFilter === "all" || r.priority === priorityFilter;
      const matchesDomain = domainFilter === "all" || r.domain === domainFilter;
      return matchesSearch && matchesPriority && matchesDomain;
    })
    .sort((a, b) => {
      // Simple string sort for time (improved parsing would be needed for real dates)
      // For this demo, assuming standard HH:MM AM/PM format
      if (sortOrder === "asc") return a.arrival.localeCompare(b.arrival);
      return b.arrival.localeCompare(a.arrival);
    });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Waiting": return "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400";
      case "Redirected": return "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400"; // Changed to Purple
      case "Completed": return "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400";
      default: return "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400";
    }
  };



  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Classification Records</h1>
            <p className="text-slate-500 dark:text-slate-400 mt-1">
              Live database of patient classifications.
            </p>
          </div>

        </div>

        {/* Stats */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Total Patients", value: data.length, icon: Users, color: "blue" },
            { label: "Critical / Fastrack", value: data.filter(r => r.priority === "FASTRACK").length, icon: AlertTriangle, color: "red" },
            { label: "Standard / Normal", value: data.filter(r => r.priority === "NORMAL").length, icon: CheckCircle, color: "emerald" },
            { label: "Waiting", value: data.filter(r => r.status === "Waiting").length, icon: Clock, color: "amber" }
          ].map((stat, i) => (
            <Card key={i} className="border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-slate-500 dark:text-slate-400">
                  {stat.label}
                </CardTitle>
                <stat.icon className={`h-4 w-4 text-${stat.color}-500`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-slate-900 dark:text-white">{stat.value}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Filters & Table Container */}
        <Card className="border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
          <CardHeader className="border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 p-4 flex flex-col xl:flex-row items-start xl:items-center justify-between gap-4">
            {/* Search */}
            <div className="relative w-full xl:w-[300px]">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <Input
                placeholder="Search Patient ID..."
                className="pl-9 bg-white dark:bg-slate-900"
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>

            {/* Filters Group */}
            <div className="flex flex-wrap items-center gap-2 w-full xl:w-auto">
              <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                <SelectTrigger className="w-[140px] bg-white dark:bg-slate-900">
                  <div className="flex items-center gap-2"><Filter className="h-3.5 w-3.5 text-slate-400" /> <SelectValue placeholder="Priority" /></div>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Priorities</SelectItem>
                  <SelectItem value="FASTRACK">Fastrack</SelectItem>
                  <SelectItem value="NORMAL">Normal</SelectItem>
                </SelectContent>
              </Select>

              <Select value={domainFilter} onValueChange={setDomainFilter}>
                <SelectTrigger className="w-[180px] bg-white dark:bg-slate-900">
                  <div className="flex items-center gap-2"><Filter className="h-3.5 w-3.5 text-slate-400" /> <SelectValue placeholder="Risk Domain" /></div>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Domains</SelectItem>
                  {uniqueDomains.map(d => <SelectItem key={d} value={d}>{d}</SelectItem>)}
                </SelectContent>
              </Select>

              <Button
                variant="outline"
                className="bg-white dark:bg-slate-900"
                onClick={() => setSortOrder(prev => prev === "asc" ? "desc" : "asc")}
              >
                <ArrowUpDown className="h-4 w-4 mr-2" />
                Arrival {sortOrder === "asc" ? "(Oldest)" : "(Newest)"}
              </Button>
            </div>
          </CardHeader>
          <div className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
                  <TableHead className="w-[100px]">Record ID</TableHead>
                  <TableHead>Patient Identifier</TableHead>
                  <TableHead>Priority</TableHead>
                  <TableHead>Risk Domain</TableHead>
                  <TableHead>Mode</TableHead>
                  <TableHead>Arrival Time</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="w-[50px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={8} className="h-24 text-center text-slate-500">
                      No records found.
                    </TableCell>
                  </TableRow>
                ) : (
                  filtered.map((row, i) => (
                    <motion.tr
                      key={row.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="group border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition-colors"
                    >
                      <TableCell className="font-medium text-slate-900 dark:text-white">{row.id}</TableCell>
                      <TableCell className="font-mono text-slate-600 dark:text-slate-300">{row.patientId}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className={row.priority === "FASTRACK"
                          ? "bg-red-50 text-red-600 border-red-200 dark:bg-red-900/20 dark:border-red-900/30"
                          : "bg-blue-50 text-blue-600 border-blue-200 dark:bg-blue-900/20 dark:border-blue-900/30"
                        }>
                          {row.priority}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-slate-600 dark:text-slate-300">{row.domain}</TableCell>
                      <TableCell className="text-slate-500 text-sm">{row.mode}</TableCell>
                      <TableCell className="text-slate-500 text-sm">{row.arrival}</TableCell>
                      <TableCell>
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(row.status)}`}>
                          {row.status}
                        </span>
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0 opacity-0 group-hover:opacity-100 transition-opacity">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>View Details</DropdownMenuItem>
                            <DropdownMenuItem className="text-red-600">Delete Record</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </motion.tr>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default ClassificationView;
