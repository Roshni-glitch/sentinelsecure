import { useState } from "react";
import { Shield, AlertTriangle, Radio, Settings, Users, FileText, Filter, Search, Activity } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Badge } from "./ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

interface HQDashboardProps {
  onNavigate: (screen: "policy" | "groupManagement") => void;
  onEmergencyBroadcast: (message: string) => void;
}

const mockViolations = [
  {
    timestamp: "2025-10-14 14:23:45",
    userId: "Agent-7742",
    violationType: "Banned Term",
    details: "confidential operation",
    actionTaken: "Blocked",
  },
  {
    timestamp: "2025-10-14 13:15:22",
    userId: "Agent-3398",
    violationType: "File Type",
    details: ".exe file",
    actionTaken: "Blocked",
  },
  {
    timestamp: "2025-10-14 12:08:11",
    userId: "Agent-5621",
    violationType: "Banned Term",
    details: "top secret",
    actionTaken: "Blocked",
  },
  {
    timestamp: "2025-10-14 11:42:03",
    userId: "Agent-7742",
    violationType: "Unauthorized Access",
    details: "Attempted group join",
    actionTaken: "Denied",
  },
];

const mockActiveUsers = [
  {
    userId: "Agent-7742",
    deviceId: "MOB-7742-A1",
    status: "Online",
    lastActivity: "2 min ago",
    clearance: "LEVEL 5",
  },
  {
    userId: "Agent-3398",
    deviceId: "MOB-3398-B2",
    status: "Online",
    lastActivity: "5 min ago",
    clearance: "LEVEL 4",
  },
  {
    userId: "Agent-5621",
    deviceId: "MOB-5621-C3",
    status: "Offline",
    lastActivity: "1 hour ago",
    clearance: "LEVEL 3",
  },
];

const mockSessionLogs = [
  {
    userId: "Agent-7742",
    deviceId: "MOB-7742-A1",
    loginTime: "2025-10-14 08:30:15",
    logoutTime: "Active",
    duration: "6h 15m",
    clearance: "LEVEL 5",
    actions: "Messages: 47, Files: 3, Calls: 2",
  },
  {
    userId: "Agent-3398",
    deviceId: "MOB-3398-B2",
    loginTime: "2025-10-14 09:15:42",
    logoutTime: "Active",
    duration: "5h 30m",
    clearance: "LEVEL 4",
    actions: "Messages: 28, Files: 1, Calls: 1",
  },
  {
    userId: "Agent-5621",
    deviceId: "MOB-5621-C3",
    loginTime: "2025-10-14 07:00:00",
    logoutTime: "2025-10-14 13:45:30",
    duration: "6h 45m",
    clearance: "LEVEL 3",
    actions: "Messages: 62, Files: 5, Calls: 4",
  },
  {
    userId: "Agent-9824",
    deviceId: "MOB-9824-D4",
    loginTime: "2025-10-14 10:20:18",
    logoutTime: "2025-10-14 14:10:52",
    duration: "3h 50m",
    clearance: "LEVEL 4",
    actions: "Messages: 15, Files: 2, Calls: 0",
  },
];

export function HQDashboard({ onNavigate, onEmergencyBroadcast }: HQDashboardProps) {
  const [broadcastMessage, setBroadcastMessage] = useState("");
  const [filterType, setFilterType] = useState("all");

  const handleSendBroadcast = () => {
    if (broadcastMessage.trim()) {
      onEmergencyBroadcast(broadcastMessage);
      setBroadcastMessage("");
    }
  };

  return (
    <div className="h-screen w-full bg-[#0a0414] flex flex-col overflow-hidden">
      {/* Top Navigation */}
      <div className="bg-[#1a0f2e] border-b border-[#8b5cf6]/20 px-6 py-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-gradient-to-br from-[#6c4ab6] to-[#8b5cf6]">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl text-white">HQ Command Center</h1>
              <p className="text-sm text-[#9ca3af]">Administrator Dashboard</p>
            </div>
          </div>
          <Badge className="bg-green-500/20 text-green-500 border-green-500/30">
            SYSTEM OPERATIONAL
          </Badge>
        </div>

        {/* Navigation Tabs */}
        <div className="flex gap-2">
          <Button
            variant="default"
            className="bg-[#8b5cf6] hover:bg-[#7c5ac6] text-white"
          >
            <Radio className="w-4 h-4 mr-2" />
            Real-Time Monitoring
          </Button>
          <Button
            onClick={() => onNavigate("policy")}
            variant="outline"
            className="bg-[#0a0414] border-[#8b5cf6]/30 text-white hover:bg-[#2d1b4e] hover:text-white"
          >
            <Settings className="w-4 h-4 mr-2" />
            Compliance & Policy
          </Button>
          <Button
            onClick={() => onNavigate("groupManagement")}
            variant="outline"
            className="bg-[#0a0414] border-[#8b5cf6]/30 text-white hover:bg-[#2d1b4e] hover:text-white"
          >
            <Users className="w-4 h-4 mr-2" />
            Group Management
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto p-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Panel 1: Compliance Violations & Session Logs */}
          <Card className="bg-[#1a0f2e] border-[#8b5cf6]/20 lg:col-span-2">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-white flex items-center gap-2">
                  <FileText className="w-5 h-5 text-[#8b5cf6]" />
                  Audit & Monitoring
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="violations" className="space-y-4">
                <TabsList className="bg-[#0a0414] border border-[#8b5cf6]/20">
                  <TabsTrigger
                    value="violations"
                    className="data-[state=active]:bg-[#8b5cf6] data-[state=active]:text-white"
                  >
                    Compliance Violations
                  </TabsTrigger>
                  <TabsTrigger
                    value="sessions"
                    className="data-[state=active]:bg-[#8b5cf6] data-[state=active]:text-white"
                  >
                    User Session & Activity Logs
                  </TabsTrigger>
                </TabsList>

                {/* Compliance Violations Tab */}
                <TabsContent value="violations">
                  <div className="flex items-center justify-end mb-4">
                    <Select value={filterType} onValueChange={setFilterType}>
                      <SelectTrigger className="w-[180px] bg-[#0a0414] border-[#8b5cf6]/30 text-white">
                        <Filter className="w-4 h-4 mr-2" />
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-[#1a0f2e] border-[#8b5cf6]/30 text-white">
                        <SelectItem value="all">All Violations</SelectItem>
                        <SelectItem value="banned-term">Banned Terms</SelectItem>
                        <SelectItem value="file-type">File Types</SelectItem>
                        <SelectItem value="unauthorized">Unauthorized Access</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="rounded-lg border border-[#8b5cf6]/20 overflow-hidden">
                    <Table>
                      <TableHeader>
                        <TableRow className="bg-[#0a0414] border-[#8b5cf6]/20 hover:bg-[#0a0414]">
                          <TableHead className="text-[#9ca3af]">Timestamp</TableHead>
                          <TableHead className="text-[#9ca3af]">User ID</TableHead>
                          <TableHead className="text-[#9ca3af]">Violation Type</TableHead>
                          <TableHead className="text-[#9ca3af]">Details</TableHead>
                          <TableHead className="text-[#9ca3af]">Action Taken</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {mockViolations.map((violation, index) => (
                          <TableRow key={index} className="border-[#8b5cf6]/20">
                            <TableCell className="text-white text-sm">
                              {violation.timestamp}
                            </TableCell>
                            <TableCell className="text-[#8b5cf6]">{violation.userId}</TableCell>
                            <TableCell>
                              <Badge
                                variant="outline"
                                className="border-red-500/50 text-red-500"
                              >
                                {violation.violationType}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-[#9ca3af] text-sm">
                              {violation.details}
                            </TableCell>
                            <TableCell>
                              <Badge className="bg-red-500/20 text-red-500 border-red-500/30">
                                {violation.actionTaken}
                              </Badge>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </TabsContent>

                {/* User Session & Activity Logs Tab */}
                <TabsContent value="sessions">
                  <div className="rounded-lg border border-[#8b5cf6]/20 overflow-hidden">
                    <Table>
                      <TableHeader>
                        <TableRow className="bg-[#0a0414] border-[#8b5cf6]/20 hover:bg-[#0a0414]">
                          <TableHead className="text-[#9ca3af]">User ID</TableHead>
                          <TableHead className="text-[#9ca3af]">Device ID</TableHead>
                          <TableHead className="text-[#9ca3af]">Login Timestamp</TableHead>
                          <TableHead className="text-[#9ca3af]">Logout Timestamp</TableHead>
                          <TableHead className="text-[#9ca3af]">Duration</TableHead>
                          <TableHead className="text-[#9ca3af]">Role/Clearance</TableHead>
                          <TableHead className="text-[#9ca3af]">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {mockSessionLogs.map((session, index) => (
                          <TableRow key={index} className="border-[#8b5cf6]/20">
                            <TableCell className="text-[#8b5cf6]">{session.userId}</TableCell>
                            <TableCell className="text-white text-sm">{session.deviceId}</TableCell>
                            <TableCell className="text-white text-sm">
                              {session.loginTime}
                            </TableCell>
                            <TableCell className="text-white text-sm">
                              {session.logoutTime === "Active" ? (
                                <Badge className="bg-green-500/20 text-green-500 border-green-500/30">
                                  Active
                                </Badge>
                              ) : (
                                session.logoutTime
                              )}
                            </TableCell>
                            <TableCell className="text-white text-sm">{session.duration}</TableCell>
                            <TableCell>
                              <Badge className="bg-[#8b5cf6]/20 text-[#8b5cf6] border-[#8b5cf6]/30">
                                {session.clearance}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-[#9ca3af] text-sm">
                              {session.actions}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>

          {/* Panel 2: Circuit Breaker & Device Control */}
          <Card className="bg-[#1a0f2e] border-[#8b5cf6]/20">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-[#f59e0b]" />
                Circuit Breaker & Device Control
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {mockActiveUsers.map((user) => (
                <div
                  key={user.userId}
                  className="bg-[#0a0414] rounded-lg p-4 border border-[#8b5cf6]/20"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <p className="text-white">{user.userId}</p>
                      <p className="text-xs text-[#9ca3af]">{user.deviceId}</p>
                      <p className="text-xs text-[#8b5cf6] mt-1">{user.clearance}</p>
                    </div>
                    <Badge
                      className={
                        user.status === "Online"
                          ? "bg-green-500/20 text-green-500 border-green-500/30"
                          : "bg-[#9ca3af]/20 text-[#9ca3af] border-[#9ca3af]/30"
                      }
                    >
                      {user.status}
                    </Badge>
                  </div>
                  <p className="text-xs text-[#9ca3af] mb-3">
                    Last activity: {user.lastActivity}
                  </p>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 bg-[#f59e0b]/10 border-[#f59e0b]/30 text-[#f59e0b] hover:bg-[#f59e0b]/20 hover:text-[#f59e0b]"
                    >
                      REVOKE ACCESS
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 bg-red-500/10 border-red-500/30 text-red-500 hover:bg-red-500/20 hover:text-red-500"
                    >
                      REMOTE WIPE DATA
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Panel 3: Emergency Broadcast */}
          <Card className="bg-[#1a0f2e] border-[#8b5cf6]/20">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Radio className="w-5 h-5 text-red-500" />
                Emergency Broadcast System
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm text-[#9ca3af]">
                  Broadcast Message
                </label>
                <Textarea
                  value={broadcastMessage}
                  onChange={(e) => setBroadcastMessage(e.target.value)}
                  placeholder="Enter critical alert message to send to all active devices..."
                  className="bg-[#0a0414] border-[#8b5cf6]/30 text-white placeholder:text-[#9ca3af] min-h-[120px]"
                />
              </div>

              <Button
                onClick={handleSendBroadcast}
                disabled={!broadcastMessage.trim()}
                className="w-full bg-red-500 hover:bg-red-600 text-white"
              >
                <Radio className="w-4 h-4 mr-2" />
                SEND CRITICAL BROADCAST
              </Button>

              {/* Preview */}
              <div className="border border-[#8b5cf6]/20 rounded-lg p-3 bg-[#0a0414]">
                <p className="text-xs text-[#9ca3af] mb-2">Mobile Preview:</p>
                <div className="bg-red-500/10 border border-red-500/30 rounded p-2">
                  <p className="text-xs text-red-500 flex items-center gap-1">
                    <AlertTriangle className="w-3 h-3" />
                    CRITICAL ALERT
                  </p>
                  <p className="text-xs text-white mt-1">
                    {broadcastMessage || "Your message will appear here..."}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
