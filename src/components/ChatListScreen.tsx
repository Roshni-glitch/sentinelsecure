import { Search, Shield, MessageCircle, Users, UserCircle, Settings, Wifi, WifiOff } from "lucide-react";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { VPNStatusIndicator } from "./VPNStatusIndicator";

interface ChatListScreenProps {
  onChatSelect: (chatId: string) => void;
  onSettingsClick: () => void;
  meshActive?: boolean;
  vpnActive?: boolean;
}

const mockChats = [
  {
    id: "1",
    name: "Alpha Team - Secure",
    lastMessage: "Mission briefing at 1400 hours",
    time: "2m ago",
    unread: 3,
    status: "high-security",
  },
  {
    id: "2",
    name: "Command Center",
    lastMessage: "Status update required",
    time: "15m ago",
    unread: 0,
    status: "compliant",
  },
  {
    id: "3",
    name: "Beta Squad",
    lastMessage: "Coordinates confirmed",
    time: "1h ago",
    unread: 1,
    status: "high-security",
  },
  {
    id: "4",
    name: "Intel Division",
    lastMessage: "New encrypted files received",
    time: "2h ago",
    unread: 0,
    status: "compliant",
  },
];

export function ChatListScreen({ onChatSelect, onSettingsClick, meshActive = true, vpnActive = true }: ChatListScreenProps) {
  return (
    <div className="h-screen w-full bg-[#0a0414] flex flex-col">
      {/* Top Bar */}
      <div className="bg-[#1a0f2e] border-b border-[#8b5cf6]/20 px-4 py-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <Shield className="w-6 h-6 text-[#8b5cf6]" />
            <h1 className="text-white">SentinelSecure</h1>
          </div>
          <div className="flex items-center gap-2">
            <VPNStatusIndicator isActive={vpnActive} />
            {meshActive ? (
              <div className="flex items-center gap-1 px-2 py-1 rounded bg-green-500/20">
                <Wifi className="w-4 h-4 text-green-500" />
                <span className="text-xs text-green-500">Mesh Active</span>
              </div>
            ) : (
              <div className="flex items-center gap-1 px-2 py-1 rounded bg-[#9ca3af]/20">
                <WifiOff className="w-4 h-4 text-[#9ca3af]" />
                <span className="text-xs text-[#9ca3af]">Offline</span>
              </div>
            )}
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[#9ca3af]" />
          <Input
            placeholder="Search conversations..."
            className="pl-10 bg-[#0a0414] border-[#8b5cf6]/30 text-white placeholder:text-[#9ca3af]"
          />
        </div>
      </div>

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto">
        {mockChats.map((chat) => (
          <div
            key={chat.id}
            onClick={() => onChatSelect(chat.id)}
            className="px-4 py-4 border-b border-[#8b5cf6]/10 hover:bg-[#1a0f2e]/50 cursor-pointer transition-colors"
          >
            <div className="flex items-center gap-3">
              <Avatar className="w-12 h-12 bg-gradient-to-br from-[#6c4ab6] to-[#8b5cf6]">
                <AvatarFallback className="text-white">
                  {chat.name.substring(0, 2).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="text-white truncate">{chat.name}</h3>
                  <span className="text-xs text-[#9ca3af]">{chat.time}</span>
                </div>
                <div className="flex items-center justify-between">
                  <p className="text-sm text-[#9ca3af] truncate">{chat.lastMessage}</p>
                  {chat.unread > 0 && (
                    <Badge className="bg-[#8b5cf6] text-white ml-2">{chat.unread}</Badge>
                  )}
                </div>
                <div className="mt-1">
                  <Badge
                    variant="outline"
                    className={
                      chat.status === "high-security"
                        ? "border-green-500/50 text-green-500 text-xs"
                        : "border-[#8b5cf6]/50 text-[#8b5cf6] text-xs"
                    }
                  >
                    {chat.status === "high-security" ? "High Security" : "Compliant"}
                  </Badge>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Navigation */}
      <div className="bg-[#1a0f2e] border-t border-[#8b5cf6]/20 px-6 py-3">
        <div className="flex items-center justify-around">
          <button className="flex flex-col items-center gap-1 text-[#8b5cf6]">
            <MessageCircle className="w-6 h-6" />
            <span className="text-xs">Chats</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-[#9ca3af] hover:text-[#8b5cf6] transition-colors">
            <Users className="w-6 h-6" />
            <span className="text-xs">Groups</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-[#9ca3af] hover:text-[#8b5cf6] transition-colors">
            <UserCircle className="w-6 h-6" />
            <span className="text-xs">Contacts</span>
          </button>
          <button
            onClick={onSettingsClick}
            className="flex flex-col items-center gap-1 text-[#9ca3af] hover:text-[#8b5cf6] transition-colors"
          >
            <Settings className="w-6 h-6" />
            <span className="text-xs">Settings</span>
          </button>
        </div>
      </div>
    </div>
  );
}
