import { useState } from "react";
import { ArrowLeft, Shield, Lock, Paperclip, Send, AlertCircle, WifiOff, Phone, Video } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Alert, AlertDescription } from "./ui/alert";
import { FileShareModal } from "./FileShareModal";
import { VPNStatusIndicator } from "./VPNStatusIndicator";
import { CallScreen } from "./CallScreen";
import { MessageContextMenu } from "./MessageContextMenu";
import { PasteRestrictedTooltip } from "./PasteRestrictedTooltip";

interface GroupChatScreenProps {
  onBack: () => void;
  offlineMode?: boolean;
  vpnActive?: boolean;
}

const mockMessages = [
  {
    id: "1",
    sender: "Command",
    content: "All units, prepare for status update",
    time: "14:23",
    isMine: false,
    isSecure: true,
  },
  {
    id: "2",
    sender: "You",
    content: "Acknowledged. Standing by.",
    time: "14:24",
    isMine: true,
    isSecure: true,
  },
  {
    id: "3",
    sender: "Alpha-2",
    content: "In position. Ready for briefing.",
    time: "14:25",
    isMine: false,
    isSecure: true,
  },
];

const restrictedPhrases = ["confidential operation", "classified", "top secret"];

export function GroupChatScreen({ onBack, offlineMode = false, vpnActive = true }: GroupChatScreenProps) {
  const [message, setMessage] = useState("");
  const [policyViolation, setPolicyViolation] = useState(false);
  const [showFileModal, setShowFileModal] = useState(false);
  const [showCall, setShowCall] = useState(false);
  const [callType, setCallType] = useState<"voice" | "video">("voice");
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number } | null>(null);
  const [showPasteTooltip, setShowPasteTooltip] = useState(false);
  const [selectedMessageId, setSelectedMessageId] = useState<string | null>(null);

  const handleMessageChange = (value: string) => {
    setMessage(value);
    
    // Check for policy violations
    const hasViolation = restrictedPhrases.some(phrase =>
      value.toLowerCase().includes(phrase)
    );
    setPolicyViolation(hasViolation);
  };

  const handleMessageLongPress = (msgId: string, event: React.MouseEvent) => {
    event.preventDefault();
    setSelectedMessageId(msgId);
    setContextMenu({ x: event.clientX, y: event.clientY });
  };

  const handleInputFocus = () => {
    // Simulate paste restriction tooltip
    setShowPasteTooltip(true);
    setTimeout(() => setShowPasteTooltip(false), 3000);
  };

  const handleStartCall = (type: "voice" | "video") => {
    setCallType(type);
    setShowCall(true);
  };

  // If call is active, show call screen
  if (showCall) {
    return (
      <CallScreen
        isVideo={callType === "video"}
        contactName="Alpha Team - Secure"
        onEndCall={() => setShowCall(false)}
      />
    );
  }

  return (
    <>
      <div className="h-screen w-full bg-[#0a0414] flex flex-col">
        {/* Header */}
        <div className="bg-[#1a0f2e] border-b border-[#8b5cf6]/20 px-4 py-4">
          <div className="flex items-center gap-3 mb-2">
            <button onClick={onBack} className="text-[#9ca3af] hover:text-white">
              <ArrowLeft className="w-6 h-6" />
            </button>
            <div className="flex-1">
              <h2 className="text-white">Alpha Team - Secure</h2>
              <p className="text-xs text-[#9ca3af]">8 members • All online</p>
            </div>
            <VPNStatusIndicator isActive={vpnActive} />
            <button
              onClick={() => handleStartCall("voice")}
              disabled={!vpnActive}
              className="p-2 rounded-lg bg-[#8b5cf6]/20 text-[#8b5cf6] hover:bg-[#8b5cf6]/30 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <Phone className="w-5 h-5" />
            </button>
            <button
              onClick={() => handleStartCall("video")}
              disabled={!vpnActive}
              className="p-2 rounded-lg bg-[#8b5cf6]/20 text-[#8b5cf6] hover:bg-[#8b5cf6]/30 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <Video className="w-5 h-5" />
            </button>
          </div>
          <Badge className="bg-green-500/20 text-green-500 border-green-500/30">
            HIGH SECURITY: Compliant
          </Badge>
        </div>

        {/* Offline Mode Banner */}
        {offlineMode && (
          <Alert className="rounded-none border-x-0 border-t-0 bg-[#f59e0b]/10 border-[#f59e0b]/30">
            <WifiOff className="h-4 w-4 text-[#f59e0b]" />
            <AlertDescription className="text-[#f59e0b] text-sm">
              Low Network Mode: Encrypted Mesh Chat Active (Short Range Only)
            </AlertDescription>
          </Alert>
        )}

        {/* VPN Disconnected Warning */}
        {!vpnActive && (
          <Alert className="rounded-none border-x-0 border-t-0 bg-red-500/10 border-red-500/30">
            <AlertCircle className="h-4 w-4 text-red-500" />
            <AlertDescription className="text-red-500 text-sm">
              CONNECTION INSECURE - RESTRICTED ACCESS: All messaging and calling features disabled
            </AlertDescription>
          </Alert>
        )}

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {mockMessages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.isMine ? "justify-end" : "justify-start"}`}
            >
              <div
                onContextMenu={(e) => handleMessageLongPress(msg.id, e)}
                onClick={(e) => {
                  if (e.detail === 2) {
                    handleMessageLongPress(msg.id, e);
                  }
                }}
                className={`max-w-[75%] rounded-lg px-4 py-2 cursor-pointer ${
                  msg.isMine
                    ? "bg-gradient-to-r from-[#6c4ab6] to-[#8b5cf6] text-white"
                    : "bg-[#1a0f2e] text-white border border-[#8b5cf6]/20"
                }`}
              >
                {!msg.isMine && (
                  <p className="text-xs text-[#8b5cf6] mb-1">{msg.sender}</p>
                )}
                <div className="flex items-start gap-2">
                  <p className="text-sm flex-1">{msg.content}</p>
                  {msg.isSecure && (
                    <Lock className="w-3 h-3 mt-0.5 opacity-50 flex-shrink-0" />
                  )}
                </div>
                <div className="flex items-center justify-between mt-1">
                  <p className="text-xs opacity-70">{msg.time}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Input Area */}
        <div className="bg-[#1a0f2e] border-t border-[#8b5cf6]/20 p-4 relative">
          {policyViolation && (
            <Alert className="mb-3 bg-red-500/10 border-red-500/30">
              <AlertCircle className="h-4 w-4 text-red-500" />
              <AlertDescription className="text-red-500 text-xs">
                Policy Violation: Restricted Content Detected
              </AlertDescription>
            </Alert>
          )}
          
          <div className="flex items-end gap-2 relative">
            <Button
              variant="outline"
              size="icon"
              onClick={() => setShowFileModal(true)}
              disabled={!vpnActive}
              className="bg-[#0a0414] border-[#8b5cf6]/30 text-[#9ca3af] hover:bg-[#2d1b4e] hover:text-white disabled:opacity-50"
            >
              <Paperclip className="w-5 h-5" />
            </Button>
            
            <div className="flex-1 relative">
              {showPasteTooltip && <PasteRestrictedTooltip />}
              <Input
                value={message}
                onChange={(e) => handleMessageChange(e.target.value)}
                onFocus={handleInputFocus}
                onPaste={(e) => {
                  e.preventDefault();
                  setShowPasteTooltip(true);
                  setTimeout(() => setShowPasteTooltip(false), 3000);
                }}
                placeholder="Type a secure message..."
                disabled={!vpnActive}
                className={`bg-[#0a0414] text-white placeholder:text-[#9ca3af] disabled:opacity-50 ${
                  policyViolation
                    ? "border-red-500 focus:border-red-500"
                    : "border-[#8b5cf6]/30 focus:border-[#8b5cf6]"
                }`}
              />
            </div>
            
            <Button
              size="icon"
              disabled={!message || policyViolation || !vpnActive}
              className="bg-gradient-to-r from-[#6c4ab6] to-[#8b5cf6] hover:from-[#7c5ac6] hover:to-[#9b6cf6] text-white disabled:opacity-50"
            >
              <Send className="w-5 h-5" />
            </Button>
          </div>

          <p className="text-xs text-[#9ca3af] mt-2 flex items-center gap-1">
            <Lock className="w-3 h-3" />
            End-to-end encrypted • Messages are tamper-proof and logged on blockchain
          </p>
        </div>
      </div>

      {/* Message Context Menu */}
      {contextMenu && (
        <MessageContextMenu
          position={contextMenu}
          onClose={() => setContextMenu(null)}
        />
      )}

      {/* File Share Modal */}
      <FileShareModal
        open={showFileModal}
        onClose={() => setShowFileModal(false)}
      />
    </>
  );
}
