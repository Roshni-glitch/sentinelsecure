import { useState } from "react";
import { ArrowLeft, Shield, Users, CheckCircle2, XCircle, FileText, Plus, Search } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "./ui/sheet";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";

interface GroupManagementScreenProps {
  onBack: () => void;
}

const mockGroups = [
  {
    id: "1",
    name: "Alpha Team - Secure",
    securityLevel: "CRITICAL",
    complianceStatus: "100%",
    members: 8,
    creator: "Command-01",
  },
  {
    id: "2",
    name: "Beta Squad",
    securityLevel: "HIGH",
    complianceStatus: "100%",
    members: 12,
    creator: "Command-02",
  },
  {
    id: "3",
    name: "Intel Division",
    securityLevel: "HIGH",
    complianceStatus: "98%",
    members: 24,
    creator: "Command-01",
  },
];

const mockPendingRequests = [
  {
    userId: "Agent-9824",
    clearanceLevel: "LEVEL 4",
    requestedGroup: "Alpha Team - Secure",
    blockchainVerified: true,
    timestamp: "2 min ago",
  },
  {
    userId: "Agent-3301",
    clearanceLevel: "LEVEL 3",
    requestedGroup: "Beta Squad",
    blockchainVerified: true,
    timestamp: "5 min ago",
  },
  {
    userId: "Agent-7156",
    clearanceLevel: "LEVEL 5",
    requestedGroup: "Intel Division",
    blockchainVerified: true,
    timestamp: "12 min ago",
  },
];

export function GroupManagementScreen({ onBack }: GroupManagementScreenProps) {
  const [showAuditLog, setShowAuditLog] = useState(false);
  const [selectedGroup, setSelectedGroup] = useState<string | null>(null);
  const [showCreateWizard, setShowCreateWizard] = useState(false);
  const [createStep, setCreateStep] = useState(1);
  const [newGroup, setNewGroup] = useState({
    name: "",
    description: "",
    securityLevel: "",
    policyProfile: "",
    initialMembers: "",
  });

  const handleApprove = (userId: string) => {
    // Handle approval logic
    console.log("Approved:", userId);
  };

  const handleReject = (userId: string) => {
    // Handle rejection logic
    console.log("Rejected:", userId);
  };

  const handleCreateGroup = () => {
    // Handle group creation
    console.log("Creating group:", newGroup);
    setShowCreateWizard(false);
    setCreateStep(1);
    setNewGroup({
      name: "",
      description: "",
      securityLevel: "",
      policyProfile: "",
      initialMembers: "",
    });
  };

  return (
    <>
      <div className="h-screen w-full bg-[#0a0414] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="bg-[#1a0f2e] border-b border-[#8b5cf6]/20 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button onClick={onBack} className="text-[#9ca3af] hover:text-white">
                <ArrowLeft className="w-6 h-6" />
              </button>
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-gradient-to-br from-[#6c4ab6] to-[#8b5cf6]">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl text-white">Group Management & Approvals</h1>
                  <p className="text-sm text-[#9ca3af]">Monitor and control secure groups</p>
                </div>
              </div>
            </div>
            <Button
              onClick={() => setShowCreateWizard(true)}
              className="bg-gradient-to-r from-[#6c4ab6] to-[#8b5cf6] hover:from-[#7c5ac6] hover:to-[#9b6cf6] text-white"
            >
              <Plus className="w-4 h-4 mr-2" />
              Create New Group
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          <Tabs defaultValue="groups" className="space-y-6">
            <TabsList className="bg-[#1a0f2e] border border-[#8b5cf6]/20">
              <TabsTrigger
                value="groups"
                className="data-[state=active]:bg-[#8b5cf6] data-[state=active]:text-white"
              >
                Active Groups
              </TabsTrigger>
              <TabsTrigger
                value="approvals"
                className="data-[state=active]:bg-[#8b5cf6] data-[state=active]:text-white"
              >
                Membership Approvals
              </TabsTrigger>
            </TabsList>

            {/* Panel 1: Active Groups */}
            <TabsContent value="groups" className="space-y-6">
              <Card className="bg-[#1a0f2e] border-[#8b5cf6]/20">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Shield className="w-5 h-5 text-[#8b5cf6]" />
                    Active Group List & Monitoring
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="rounded-lg border border-[#8b5cf6]/20 overflow-hidden">
                    <Table>
                      <TableHeader>
                        <TableRow className="bg-[#0a0414] border-[#8b5cf6]/20 hover:bg-[#0a0414]">
                          <TableHead className="text-[#9ca3af]">Group Name</TableHead>
                          <TableHead className="text-[#9ca3af]">Security Level</TableHead>
                          <TableHead className="text-[#9ca3af]">Compliance Status</TableHead>
                          <TableHead className="text-[#9ca3af]">Total Members</TableHead>
                          <TableHead className="text-[#9ca3af]">Creator</TableHead>
                          <TableHead className="text-[#9ca3af]">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {mockGroups.map((group) => (
                          <TableRow key={group.id} className="border-[#8b5cf6]/20">
                            <TableCell className="text-white">{group.name}</TableCell>
                            <TableCell>
                              <Badge
                                className={
                                  group.securityLevel === "CRITICAL"
                                    ? "bg-red-500/20 text-red-500 border-red-500/30"
                                    : "bg-[#f59e0b]/20 text-[#f59e0b] border-[#f59e0b]/30"
                                }
                              >
                                {group.securityLevel}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <span className="text-green-500">{group.complianceStatus}</span>
                            </TableCell>
                            <TableCell className="text-white">{group.members}</TableCell>
                            <TableCell className="text-[#8b5cf6]">{group.creator}</TableCell>
                            <TableCell>
                              <div className="flex gap-2">
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => {
                                    setSelectedGroup(group.id);
                                    setShowAuditLog(true);
                                  }}
                                  className="bg-[#0a0414] border-[#8b5cf6]/30 text-[#8b5cf6] hover:bg-[#2d1b4e] hover:text-[#8b5cf6]"
                                >
                                  <FileText className="w-3 h-3 mr-1" />
                                  Audit Log
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Panel 2: Membership Approvals */}
            <TabsContent value="approvals" className="space-y-6">
              <Card className="bg-[#1a0f2e] border-[#8b5cf6]/20">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Users className="w-5 h-5 text-[#8b5cf6]" />
                    Membership Approval Queue
                  </CardTitle>
                  <p className="text-sm text-[#9ca3af]">
                    Review pending group join requests with blockchain identity verification
                  </p>
                </CardHeader>
                <CardContent className="space-y-4">
                  {mockPendingRequests.map((request, index) => (
                    <div
                      key={index}
                      className="bg-[#0a0414] rounded-lg p-4 border border-[#8b5cf6]/20"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <p className="text-white">{request.userId}</p>
                            <Badge className="bg-[#8b5cf6]/20 text-[#8b5cf6] border-[#8b5cf6]/30">
                              {request.clearanceLevel}
                            </Badge>
                          </div>
                          <p className="text-sm text-[#9ca3af] mb-1">
                            Requested: <span className="text-white">{request.requestedGroup}</span>
                          </p>
                          <p className="text-xs text-[#9ca3af]">{request.timestamp}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          {request.blockchainVerified ? (
                            <>
                              <CheckCircle2 className="w-5 h-5 text-green-500" />
                              <div className="text-right">
                                <p className="text-xs text-green-500">Blockchain ID</p>
                                <p className="text-xs text-green-500">VERIFIED</p>
                              </div>
                            </>
                          ) : (
                            <>
                              <XCircle className="w-5 h-5 text-red-500" />
                              <div className="text-right">
                                <p className="text-xs text-red-500">Not Verified</p>
                              </div>
                            </>
                          )}
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          onClick={() => handleApprove(request.userId)}
                          className="flex-1 bg-[#8b5cf6] hover:bg-[#7c5ac6] text-white"
                        >
                          <CheckCircle2 className="w-4 h-4 mr-2" />
                          APPROVE
                        </Button>
                        <Button
                          onClick={() => handleReject(request.userId)}
                          variant="outline"
                          className="flex-1 bg-red-500/10 border-red-500/30 text-red-500 hover:bg-red-500/20 hover:text-red-500"
                        >
                          <XCircle className="w-4 h-4 mr-2" />
                          REJECT
                        </Button>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {/* Audit Log Side Panel */}
      <Sheet open={showAuditLog} onOpenChange={setShowAuditLog}>
        <SheetContent className="bg-[#1a0f2e] border-[#8b5cf6]/20 text-white w-[500px]">
          <SheetHeader>
            <SheetTitle className="text-white">Group Audit Log</SheetTitle>
            <SheetDescription className="text-[#9ca3af]">
              Policy violations and membership changes for selected group
            </SheetDescription>
          </SheetHeader>
          <div className="mt-6 space-y-3">
            <div className="bg-[#0a0414] rounded-lg p-3 border border-green-500/20">
              <p className="text-sm text-white mb-1">Member Added</p>
              <p className="text-xs text-[#9ca3af]">Agent-7742 joined the group</p>
              <p className="text-xs text-[#9ca3af] mt-1">2 hours ago</p>
            </div>
            <div className="bg-[#0a0414] rounded-lg p-3 border border-red-500/20">
              <p className="text-sm text-white mb-1">Policy Violation</p>
              <p className="text-xs text-[#9ca3af]">Agent-3398 - Banned term detected</p>
              <p className="text-xs text-[#9ca3af] mt-1">5 hours ago</p>
            </div>
            <div className="bg-[#0a0414] rounded-lg p-3 border border-[#8b5cf6]/20">
              <p className="text-sm text-white mb-1">Message Logged</p>
              <p className="text-xs text-[#9ca3af]">Blockchain integrity verified</p>
              <p className="text-xs text-[#9ca3af] mt-1">1 day ago</p>
            </div>
          </div>
        </SheetContent>
      </Sheet>

      {/* Create Group Wizard Sheet */}
      <Sheet open={showCreateWizard} onOpenChange={setShowCreateWizard}>
        <SheetContent className="bg-[#1a0f2e] border-[#8b5cf6]/20 text-white w-[600px]">
          <SheetHeader>
            <SheetTitle className="text-white">New Group Creation Wizard</SheetTitle>
            <SheetDescription className="text-[#9ca3af]">
              Step {createStep} of 3
            </SheetDescription>
          </SheetHeader>
          <div className="mt-6 space-y-6">
            {createStep === 1 && (
              <div className="space-y-4">
                <h3 className="text-white">Group Details</h3>
                <div className="space-y-2">
                  <label className="text-sm text-[#9ca3af]">Group Name *</label>
                  <Input
                    value={newGroup.name}
                    onChange={(e) => setNewGroup({ ...newGroup, name: e.target.value })}
                    placeholder="Enter group name"
                    className="bg-[#0a0414] border-[#8b5cf6]/30 text-white"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-[#9ca3af]">Group Description</label>
                  <Textarea
                    value={newGroup.description}
                    onChange={(e) => setNewGroup({ ...newGroup, description: e.target.value })}
                    placeholder="Enter group description"
                    className="bg-[#0a0414] border-[#8b5cf6]/30 text-white"
                  />
                </div>
                <Button
                  onClick={() => setCreateStep(2)}
                  disabled={!newGroup.name}
                  className="w-full bg-gradient-to-r from-[#6c4ab6] to-[#8b5cf6] hover:from-[#7c5ac6] hover:to-[#9b6cf6] text-white"
                >
                  Next: Security & Policy
                </Button>
              </div>
            )}

            {createStep === 2 && (
              <div className="space-y-4">
                <h3 className="text-white">Security & Policy</h3>
                <div className="space-y-2">
                  <label className="text-sm text-[#9ca3af]">Security Level *</label>
                  <Select
                    value={newGroup.securityLevel}
                    onValueChange={(value) =>
                      setNewGroup({ ...newGroup, securityLevel: value })
                    }
                  >
                    <SelectTrigger className="bg-[#0a0414] border-[#8b5cf6]/30 text-white">
                      <SelectValue placeholder="Select security level" />
                    </SelectTrigger>
                    <SelectContent className="bg-[#1a0f2e] border-[#8b5cf6]/30 text-white">
                      <SelectItem value="critical">CRITICAL</SelectItem>
                      <SelectItem value="high">HIGH</SelectItem>
                      <SelectItem value="medium">MEDIUM</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-[#9ca3af]">Compliance Policy Profile</label>
                  <Select
                    value={newGroup.policyProfile}
                    onValueChange={(value) =>
                      setNewGroup({ ...newGroup, policyProfile: value })
                    }
                  >
                    <SelectTrigger className="bg-[#0a0414] border-[#8b5cf6]/30 text-white">
                      <SelectValue placeholder="Select policy profile" />
                    </SelectTrigger>
                    <SelectContent className="bg-[#1a0f2e] border-[#8b5cf6]/30 text-white">
                      <SelectItem value="default">Default MoD Policy</SelectItem>
                      <SelectItem value="strict">Strict Compliance</SelectItem>
                      <SelectItem value="custom">Custom Policy</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex gap-2">
                  <Button
                    onClick={() => setCreateStep(1)}
                    variant="outline"
                    className="flex-1 bg-[#0a0414] border-[#8b5cf6]/30 text-white hover:bg-[#2d1b4e] hover:text-white"
                  >
                    Back
                  </Button>
                  <Button
                    onClick={() => setCreateStep(3)}
                    disabled={!newGroup.securityLevel}
                    className="flex-1 bg-gradient-to-r from-[#6c4ab6] to-[#8b5cf6] hover:from-[#7c5ac6] hover:to-[#9b6cf6] text-white"
                  >
                    Next: Members
                  </Button>
                </div>
              </div>
            )}

            {createStep === 3 && (
              <div className="space-y-4">
                <h3 className="text-white">Initial Members</h3>
                <div className="space-y-2">
                  <label className="text-sm text-[#9ca3af]">Search and Add Members</label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[#9ca3af]" />
                    <Input
                      value={newGroup.initialMembers}
                      onChange={(e) =>
                        setNewGroup({ ...newGroup, initialMembers: e.target.value })
                      }
                      placeholder="Enter User ID or name..."
                      className="pl-10 bg-[#0a0414] border-[#8b5cf6]/30 text-white"
                    />
                  </div>
                </div>
                <div className="bg-[#0a0414] rounded-lg p-3 border border-[#8b5cf6]/20">
                  <p className="text-xs text-[#9ca3af]">
                    No members added yet. You can add members after group creation.
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button
                    onClick={() => setCreateStep(2)}
                    variant="outline"
                    className="flex-1 bg-[#0a0414] border-[#8b5cf6]/30 text-white hover:bg-[#2d1b4e] hover:text-white"
                  >
                    Back
                  </Button>
                  <Button
                    onClick={handleCreateGroup}
                    className="flex-1 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    CREATE & ACTIVATE GROUP
                  </Button>
                </div>
              </div>
            )}
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
