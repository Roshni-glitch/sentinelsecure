import { Shield, Lock, Users, Activity, Database, CheckCircle2, AlertTriangle, Wifi } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";

export function DesktopDashboard() {
  return (
    <div className="h-screen w-full bg-[#0a0414] p-6 overflow-y-auto">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-gradient-to-br from-[#6c4ab6] to-[#8b5cf6]">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl text-white">SentinelSecure Dashboard</h1>
              <p className="text-sm text-[#9ca3af]">High-Security Communication Platform</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge className="bg-green-500/20 text-green-500 border-green-500/30">
              <CheckCircle2 className="w-3 h-3 mr-1" />
              System Secure
            </Badge>
            <Badge className="bg-[#8b5cf6]/20 text-[#8b5cf6] border-[#8b5cf6]/30">
              <Wifi className="w-3 h-3 mr-1" />
              Mesh Active
            </Badge>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <Card className="bg-[#1a0f2e] border-[#8b5cf6]/20">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm text-[#9ca3af]">Active Connections</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <p className="text-2xl text-white">24</p>
              <Users className="w-8 h-8 text-[#8b5cf6]" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-[#1a0f2e] border-[#8b5cf6]/20">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm text-[#9ca3af]">Messages Encrypted</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <p className="text-2xl text-white">1,247</p>
              <Lock className="w-8 h-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-[#1a0f2e] border-[#8b5cf6]/20">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm text-[#9ca3af]">Security Events</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <p className="text-2xl text-white">0</p>
              <Activity className="w-8 h-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-[#1a0f2e] border-[#8b5cf6]/20">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm text-[#9ca3af]">Blockchain Logs</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <p className="text-2xl text-white">1,247</p>
              <Database className="w-8 h-8 text-[#8b5cf6]" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Security Status */}
        <Card className="bg-[#1a0f2e] border-[#8b5cf6]/20">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Shield className="w-5 h-5 text-[#8b5cf6]" />
              Security Compliance Status
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-[#9ca3af]">Zero-Trust Authentication</span>
                <span className="text-green-500 flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4" />
                  Active
                </span>
              </div>
              <Progress value={100} className="h-2 bg-[#0a0414]" />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-[#9ca3af]">Multi-Factor Auth</span>
                <span className="text-green-500 flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4" />
                  Enabled
                </span>
              </div>
              <Progress value={100} className="h-2 bg-[#0a0414]" />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-[#9ca3af]">Device Health Check</span>
                <span className="text-green-500 flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4" />
                  Passed
                </span>
              </div>
              <Progress value={100} className="h-2 bg-[#0a0414]" />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-[#9ca3af]">Blockchain Integrity</span>
                <span className="text-green-500 flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4" />
                  Verified
                </span>
              </div>
              <Progress value={100} className="h-2 bg-[#0a0414]" />
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card className="bg-[#1a0f2e] border-[#8b5cf6]/20">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Activity className="w-5 h-5 text-[#8b5cf6]" />
              Recent Security Events
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-start gap-3 p-3 bg-[#0a0414] rounded-lg border border-green-500/20">
              <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5" />
              <div className="flex-1 min-w-0">
                <p className="text-sm text-white">Device authentication successful</p>
                <p className="text-xs text-[#9ca3af]">2 minutes ago</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-[#0a0414] rounded-lg border border-green-500/20">
              <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5" />
              <div className="flex-1 min-w-0">
                <p className="text-sm text-white">Message integrity verified on blockchain</p>
                <p className="text-xs text-[#9ca3af]">5 minutes ago</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-[#0a0414] rounded-lg border border-green-500/20">
              <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5" />
              <div className="flex-1 min-w-0">
                <p className="text-sm text-white">File scan completed - No threats detected</p>
                <p className="text-xs text-[#9ca3af]">12 minutes ago</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-[#0a0414] rounded-lg border border-[#f59e0b]/20">
              <AlertTriangle className="w-4 h-4 text-[#f59e0b] mt-0.5" />
              <div className="flex-1 min-w-0">
                <p className="text-sm text-white">Policy violation blocked in chat</p>
                <p className="text-xs text-[#9ca3af]">1 hour ago</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Feature Overview */}
        <Card className="bg-[#1a0f2e] border-[#8b5cf6]/20 lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-white">Active Security Features</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {[
                { name: "Zero-Trust Architecture", status: "active" },
                { name: "Policy-Based Enforcement", status: "active" },
                { name: "Multi-Factor Authentication", status: "active" },
                { name: "Device Health Monitoring", status: "active" },
                { name: "Emergency Panic Mode", status: "active" },
                { name: "Mesh Network Support", status: "active" },
                { name: "Local AI Assistant", status: "active" },
                { name: "Tamper-Proof Messaging", status: "active" },
                { name: "AI File Threat Scanning", status: "active" },
                { name: "Blockchain Audit Trail", status: "active" },
                { name: "Mandatory Updates", status: "active" },
                { name: "Content Compliance Filter", status: "active" },
              ].map((feature, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 p-2 bg-[#0a0414] rounded-lg border border-[#8b5cf6]/20"
                >
                  <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0" />
                  <span className="text-sm text-white truncate">{feature.name}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
