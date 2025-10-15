import { useState } from "react";
import { Phone, Video, Mic, MicOff, Volume2, VolumeX, PhoneOff, Shield } from "lucide-react";
import { motion } from "motion/react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";

interface CallScreenProps {
  isVideo: boolean;
  contactName: string;
  onEndCall: () => void;
}

export function CallScreen({ isVideo, contactName, onEndCall }: CallScreenProps) {
  const [isMuted, setIsMuted] = useState(false);
  const [isSpeakerOn, setIsSpeakerOn] = useState(false);
  const [isVideoOn, setIsVideoOn] = useState(isVideo);

  return (
    <div className="fixed inset-0 z-[100] bg-[#0a0414] flex flex-col">
      {/* Status Bar */}
      <div className="bg-[#1a0f2e] border-b border-[#8b5cf6]/20 px-6 py-4">
        <Badge className="bg-green-500/20 text-green-500 border-green-500/30 flex items-center gap-2 w-fit">
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <Shield className="w-4 h-4" />
          </motion.div>
          <span className="text-xs">End-to-End Encrypted via Private VPN Tunnel</span>
        </Badge>
      </div>

      {/* Call Content */}
      <div className="flex-1 flex flex-col items-center justify-center p-6">
        {/* Contact Info */}
        <div className="text-center mb-8">
          <motion.div
            animate={{
              scale: [1, 1.05, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="w-32 h-32 rounded-full bg-gradient-to-br from-[#6c4ab6] to-[#8b5cf6] flex items-center justify-center mb-4 mx-auto"
          >
            <span className="text-4xl text-white">
              {contactName.substring(0, 2).toUpperCase()}
            </span>
          </motion.div>
          <h2 className="text-2xl text-white mb-2">{contactName}</h2>
          <p className="text-sm text-[#9ca3af]">
            {isVideo ? "Video Call" : "Voice Call"} • 00:45
          </p>
        </div>

        {/* Encryption Status */}
        <div className="bg-[#1a0f2e] rounded-lg p-4 border border-green-500/20 mb-8 max-w-md">
          <p className="text-xs text-green-500 text-center flex items-center justify-center gap-2">
            <Shield className="w-4 h-4" />
            Secure connection established • All audio/video encrypted
          </p>
        </div>

        {/* Video Preview (if video call) */}
        {isVideo && isVideoOn && (
          <div className="absolute bottom-32 right-6 w-32 h-48 bg-[#1a0f2e] rounded-lg border-2 border-[#8b5cf6]/30 overflow-hidden">
            <div className="w-full h-full bg-gradient-to-br from-[#2d1b4e] to-[#1a0f2e] flex items-center justify-center">
              <p className="text-xs text-[#9ca3af]">Your Video</p>
            </div>
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="bg-[#1a0f2e] border-t border-[#8b5cf6]/20 px-6 py-8">
        <div className="flex items-center justify-center gap-6">
          {/* Mute */}
          <button
            onClick={() => setIsMuted(!isMuted)}
            className={`p-4 rounded-full transition-colors ${
              isMuted
                ? "bg-red-500/20 text-red-500"
                : "bg-[#8b5cf6]/20 text-[#8b5cf6] hover:bg-[#8b5cf6]/30"
            }`}
          >
            {isMuted ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
          </button>

          {/* Speaker */}
          <button
            onClick={() => setIsSpeakerOn(!isSpeakerOn)}
            className={`p-4 rounded-full transition-colors ${
              isSpeakerOn
                ? "bg-[#8b5cf6] text-white"
                : "bg-[#8b5cf6]/20 text-[#8b5cf6] hover:bg-[#8b5cf6]/30"
            }`}
          >
            {isSpeakerOn ? <Volume2 className="w-6 h-6" /> : <VolumeX className="w-6 h-6" />}
          </button>

          {/* End Call */}
          <button
            onClick={onEndCall}
            className="p-6 rounded-full bg-red-500 hover:bg-red-600 text-white transition-colors"
          >
            <PhoneOff className="w-8 h-8" />
          </button>

          {/* Video Toggle (if video call) */}
          {isVideo && (
            <button
              onClick={() => setIsVideoOn(!isVideoOn)}
              className={`p-4 rounded-full transition-colors ${
                !isVideoOn
                  ? "bg-red-500/20 text-red-500"
                  : "bg-[#8b5cf6]/20 text-[#8b5cf6] hover:bg-[#8b5cf6]/30"
              }`}
            >
              <Video className="w-6 h-6" />
            </button>
          )}
        </div>

        <p className="text-xs text-center text-[#9ca3af] mt-6">
          All communications are secured and monitored
        </p>
      </div>
    </div>
  );
}
