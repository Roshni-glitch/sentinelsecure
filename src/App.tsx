import { useState } from "react";
import { Monitor, Smartphone } from "lucide-react";
import { LoginScreen } from "./components/LoginScreen";
import { VerificationScreen } from "./components/VerificationScreen";
import { DeviceCheckScreen } from "./components/DeviceCheckScreen";
import { ChatListScreen } from "./components/ChatListScreen";
import { GroupChatScreen } from "./components/GroupChatScreen";
import { SettingsScreen } from "./components/SettingsScreen";
import { EmergencyScreen } from "./components/EmergencyScreen";
import { ChatbotScreen } from "./components/ChatbotScreen";
import { DesktopDashboard } from "./components/DesktopDashboard";
import { HQDashboard } from "./components/HQDashboard";
import { PolicyManagerScreen } from "./components/PolicyManagerScreen";
import { GroupManagementScreen } from "./components/GroupManagementScreen";
import { EmergencyBroadcastOverlay } from "./components/EmergencyBroadcastOverlay";
import { ScreenshotBlockOverlay } from "./components/ScreenshotBlockOverlay";

type Screen =
  | "login"
  | "verification"
  | "deviceCheck"
  | "chatList"
  | "groupChat"
  | "settings"
  | "emergency"
  | "chatbot"
  | "desktop"
  | "hqDashboard"
  | "policyManager"
  | "groupManagement";

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("login");
  const [meshActive, setMeshActive] = useState(true);
  const [vpnActive, setVpnActive] = useState(true);
  const [viewMode, setViewMode] = useState<"mobile" | "desktop">("mobile");
  const [emergencyBroadcast, setEmergencyBroadcast] = useState<string | null>(null);
  const [showScreenshotBlock, setShowScreenshotBlock] = useState(false);

  const handleEmergencyBroadcast = (message: string) => {
    setEmergencyBroadcast(message);
  };

  const renderScreen = () => {
    // Admin/HQ Desktop views
    if (currentScreen === "hqDashboard") {
      return (
        <HQDashboard
          onNavigate={(screen) => setCurrentScreen(screen)}
          onEmergencyBroadcast={handleEmergencyBroadcast}
        />
      );
    }

    if (currentScreen === "policyManager") {
      return <PolicyManagerScreen onBack={() => setCurrentScreen("hqDashboard")} />;
    }

    if (currentScreen === "groupManagement") {
      return <GroupManagementScreen onBack={() => setCurrentScreen("hqDashboard")} />;
    }

    // Desktop view
    if (viewMode === "desktop" || currentScreen === "desktop") {
      return <DesktopDashboard />;
    }

    // Mobile views
    switch (currentScreen) {
      case "login":
        return <LoginScreen onLogin={() => setCurrentScreen("verification")} />;

      case "verification":
        return <VerificationScreen onVerify={() => setCurrentScreen("deviceCheck")} />;

      case "deviceCheck":
        return (
          <DeviceCheckScreen
            onSuccess={() => setCurrentScreen("chatList")}
            simulateFailure={null} // Change to "outdated" or "rooted" to test failure modes
          />
        );

      case "chatList":
        return (
          <ChatListScreen
            onChatSelect={() => setCurrentScreen("groupChat")}
            onSettingsClick={() => setCurrentScreen("settings")}
            meshActive={meshActive}
            vpnActive={vpnActive}
          />
        );

      case "groupChat":
        return (
          <GroupChatScreen
            onBack={() => setCurrentScreen("chatList")}
            offlineMode={!meshActive}
            vpnActive={vpnActive}
          />
        );

      case "settings":
        return (
          <SettingsScreen
            onBack={() => setCurrentScreen("chatList")}
            onEmergencyMode={() => setCurrentScreen("emergency")}
            onChatbot={() => setCurrentScreen("chatbot")}
          />
        );

      case "emergency":
        return <EmergencyScreen onBack={() => setCurrentScreen("settings")} />;

      case "chatbot":
        return <ChatbotScreen onBack={() => setCurrentScreen("settings")} />;

      default:
        return <LoginScreen onLogin={() => setCurrentScreen("verification")} />;
    }
  };

  return (
    <div className="size-full bg-[#0a0414] flex items-center justify-center">
      {/* Mobile/Desktop Responsive Container */}
      <div className={
        currentScreen === "hqDashboard" || currentScreen === "policyManager" || currentScreen === "groupManagement"
          ? "w-full h-full"
          : viewMode === "desktop"
          ? "w-full h-full"
          : "w-full h-full max-w-[430px] mx-auto relative shadow-2xl"
      }>
        {renderScreen()}
      </div>

      {/* Emergency Broadcast Overlay */}
      {emergencyBroadcast && (
        <EmergencyBroadcastOverlay
          message={emergencyBroadcast}
          onClose={() => setEmergencyBroadcast(null)}
        />
      )}

      {/* Screenshot Block Overlay */}
      {showScreenshotBlock && (
        <ScreenshotBlockOverlay
          onClose={() => setShowScreenshotBlock(false)}
        />
      )}
      
      {/* Quick Navigation Toggle (Development Helper) */}
      <div className="fixed bottom-4 right-4 bg-[#1a0f2e] border border-[#8b5cf6]/20 rounded-lg p-2 shadow-lg space-y-1 z-50 max-w-[200px]">
        <p className="text-xs text-[#9ca3af] mb-1 px-2">Quick Nav</p>
        
        {/* View Mode Toggle */}
        <div className="flex gap-1 mb-2">
          <button
            onClick={() => {
              setViewMode("mobile");
              if (currentScreen === "desktop" || currentScreen === "hqDashboard") setCurrentScreen("login");
            }}
            className={`flex-1 text-xs px-2 py-1 rounded transition-colors flex items-center justify-center gap-1 ${
              viewMode === "mobile"
                ? "bg-[#8b5cf6] text-white"
                : "bg-[#8b5cf6]/20 text-[#8b5cf6] hover:bg-[#8b5cf6]/30"
            }`}
          >
            <Smartphone className="w-3 h-3" />
            Mobile
          </button>
          <button
            onClick={() => {
              setViewMode("desktop");
              setCurrentScreen("desktop");
            }}
            className={`flex-1 text-xs px-2 py-1 rounded transition-colors flex items-center justify-center gap-1 ${
              viewMode === "desktop"
                ? "bg-[#8b5cf6] text-white"
                : "bg-[#8b5cf6]/20 text-[#8b5cf6] hover:bg-[#8b5cf6]/30"
            }`}
          >
            <Monitor className="w-3 h-3" />
            Desktop
          </button>
        </div>

        <div className="border-t border-[#8b5cf6]/20 pt-2 space-y-1">
          <p className="text-xs text-[#9ca3af] mb-1 px-2">Mobile</p>
          <button
            onClick={() => setMeshActive(!meshActive)}
            className="w-full text-xs px-2 py-1 rounded bg-[#8b5cf6]/20 text-[#8b5cf6] hover:bg-[#8b5cf6]/30 transition-colors"
          >
            Mesh: {meshActive ? "ON" : "OFF"}
          </button>
          <button
            onClick={() => setVpnActive(!vpnActive)}
            className="w-full text-xs px-2 py-1 rounded bg-[#8b5cf6]/20 text-[#8b5cf6] hover:bg-[#8b5cf6]/30 transition-colors"
          >
            VPN: {vpnActive ? "ON" : "OFF"}
          </button>
          <button
            onClick={() => {
              setViewMode("mobile");
              setCurrentScreen("login");
            }}
            className="w-full text-xs px-2 py-1 rounded bg-[#8b5cf6]/20 text-[#8b5cf6] hover:bg-[#8b5cf6]/30 transition-colors"
          >
            Login Flow
          </button>
          <button
            onClick={() => {
              setViewMode("mobile");
              setCurrentScreen("chatList");
            }}
            className="w-full text-xs px-2 py-1 rounded bg-[#8b5cf6]/20 text-[#8b5cf6] hover:bg-[#8b5cf6]/30 transition-colors"
          >
            Chat View
          </button>
          <button
            onClick={() => {
              setViewMode("mobile");
              setCurrentScreen("emergency");
            }}
            className="w-full text-xs px-2 py-1 rounded bg-red-500/20 text-red-500 hover:bg-red-500/30 transition-colors"
          >
            Emergency
          </button>
          <button
            onClick={() => setEmergencyBroadcast("IMMEDIATE EVACUATION REQUIRED. All personnel report to designated assembly points. This is not a drill.")}
            className="w-full text-xs px-2 py-1 rounded bg-red-500/20 text-red-500 hover:bg-red-500/30 transition-colors"
          >
            Test Broadcast
          </button>
          <button
            onClick={() => setShowScreenshotBlock(true)}
            className="w-full text-xs px-2 py-1 rounded bg-red-500/20 text-red-500 hover:bg-red-500/30 transition-colors"
          >
            Screenshot Block
          </button>
        </div>

        <div className="border-t border-[#8b5cf6]/20 pt-2 space-y-1">
          <p className="text-xs text-[#9ca3af] mb-1 px-2">Admin HQ</p>
          <button
            onClick={() => setCurrentScreen("hqDashboard")}
            className="w-full text-xs px-2 py-1 rounded bg-[#8b5cf6]/20 text-[#8b5cf6] hover:bg-[#8b5cf6]/30 transition-colors"
          >
            HQ Dashboard
          </button>
          <button
            onClick={() => setCurrentScreen("policyManager")}
            className="w-full text-xs px-2 py-1 rounded bg-[#8b5cf6]/20 text-[#8b5cf6] hover:bg-[#8b5cf6]/30 transition-colors"
          >
            Policy Manager
          </button>
          <button
            onClick={() => setCurrentScreen("groupManagement")}
            className="w-full text-xs px-2 py-1 rounded bg-[#8b5cf6]/20 text-[#8b5cf6] hover:bg-[#8b5cf6]/30 transition-colors"
          >
            Group Management
          </button>
        </div>
      </div>
    </div>
  );
}
