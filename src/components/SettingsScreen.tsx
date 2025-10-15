import { ArrowLeft, Shield, FileText, Bot, AlertTriangle, User, Bell, Lock, Database } from "lucide-react";
import { Button } from "./ui/button";
import { Separator } from "./ui/separator";

interface SettingsScreenProps {
  onBack: () => void;
  onEmergencyMode: () => void;
  onChatbot: () => void;
}

export function SettingsScreen({ onBack, onEmergencyMode, onChatbot }: SettingsScreenProps) {
  return (
    <div className="h-screen w-full bg-[#0a0414] flex flex-col">
      {/* Header */}
      <div className="bg-[#1a0f2e] border-b border-[#8b5cf6]/20 px-4 py-4">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="text-[#9ca3af] hover:text-white">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h2 className="text-white">Settings</h2>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {/* Profile Section */}
        <div className="p-4">
          <div className="bg-[#1a0f2e] rounded-lg p-4 border border-[#8b5cf6]/20">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#6c4ab6] to-[#8b5cf6] flex items-center justify-center">
                <User className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-white">Agent-7742</h3>
                <p className="text-sm text-[#9ca3af]">Security Clearance: LEVEL 5</p>
                <p className="text-xs text-green-500 mt-1">✓ Verified Identity</p>
              </div>
            </div>
          </div>
        </div>

        <Separator className="bg-[#8b5cf6]/10" />

        {/* Security Features */}
        <div className="p-4 space-y-2">
          <h3 className="text-sm text-[#9ca3af] mb-3">Security Features</h3>

          <button
            onClick={onChatbot}
            className="w-full bg-[#1a0f2e] hover:bg-[#2d1b4e] border border-[#8b5cf6]/20 rounded-lg p-4 text-left transition-colors"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-[#8b5cf6]/20">
                  <Bot className="w-5 h-5 text-[#8b5cf6]" />
                </div>
                <div>
                  <h4 className="text-white">Secure AI Assistant</h4>
                  <p className="text-xs text-[#9ca3af]">Local processing only</p>
                </div>
              </div>
              <ArrowLeft className="w-5 h-5 text-[#9ca3af] rotate-180" />
            </div>
          </button>

          <button className="w-full bg-[#1a0f2e] hover:bg-[#2d1b4e] border border-[#8b5cf6]/20 rounded-lg p-4 text-left transition-colors">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-[#8b5cf6]/20">
                  <FileText className="w-5 h-5 text-[#8b5cf6]" />
                </div>
                <div>
                  <h4 className="text-white">Security Log</h4>
                  <p className="text-xs text-[#9ca3af]">View audit trail</p>
                </div>
              </div>
              <ArrowLeft className="w-5 h-5 text-[#9ca3af] rotate-180" />
            </div>
          </button>

          <button className="w-full bg-[#1a0f2e] hover:bg-[#2d1b4e] border border-[#8b5cf6]/20 rounded-lg p-4 text-left transition-colors">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-[#8b5cf6]/20">
                  <Database className="w-5 h-5 text-[#8b5cf6]" />
                </div>
                <div>
                  <h4 className="text-white">Blockchain Verification</h4>
                  <p className="text-xs text-[#9ca3af]">Message integrity logs</p>
                </div>
              </div>
              <ArrowLeft className="w-5 h-5 text-[#9ca3af] rotate-180" />
            </div>
          </button>
        </div>

        <Separator className="bg-[#8b5cf6]/10" />

        {/* General Settings */}
        <div className="p-4 space-y-2">
          <h3 className="text-sm text-[#9ca3af] mb-3">General</h3>

          <button className="w-full bg-[#1a0f2e] hover:bg-[#2d1b4e] border border-[#8b5cf6]/20 rounded-lg p-4 text-left transition-colors">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-[#8b5cf6]/20">
                  <Bell className="w-5 h-5 text-[#8b5cf6]" />
                </div>
                <div>
                  <h4 className="text-white">Notifications</h4>
                  <p className="text-xs text-[#9ca3af]">Manage alerts</p>
                </div>
              </div>
              <ArrowLeft className="w-5 h-5 text-[#9ca3af] rotate-180" />
            </div>
          </button>

          <button className="w-full bg-[#1a0f2e] hover:bg-[#2d1b4e] border border-[#8b5cf6]/20 rounded-lg p-4 text-left transition-colors">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-[#8b5cf6]/20">
                  <Lock className="w-5 h-5 text-[#8b5cf6]" />
                </div>
                <div>
                  <h4 className="text-white">Privacy & Security</h4>
                  <p className="text-xs text-[#9ca3af]">Advanced settings</p>
                </div>
              </div>
              <ArrowLeft className="w-5 h-5 text-[#9ca3af] rotate-180" />
            </div>
          </button>
        </div>

        <Separator className="bg-[#8b5cf6]/10" />

        {/* Emergency Mode */}
        <div className="p-4">
          <h3 className="text-sm text-[#9ca3af] mb-3">Critical Actions</h3>
          
          <Button
            onClick={onEmergencyMode}
            className="w-full bg-red-500/20 hover:bg-red-500/30 text-red-500 border border-red-500/30"
          >
            <AlertTriangle className="w-5 h-5 mr-2" />
            Emergency Mode
          </Button>
        </div>
      </div>
    </div>
  );
}
