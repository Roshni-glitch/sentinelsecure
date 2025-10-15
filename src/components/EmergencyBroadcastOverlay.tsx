import { AlertTriangle, X } from "lucide-react";
import { motion } from "motion/react";
import { Button } from "./ui/button";

interface EmergencyBroadcastOverlayProps {
  message: string;
  onClose: () => void;
}

export function EmergencyBroadcastOverlay({ message, onClose }: EmergencyBroadcastOverlayProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-red-500/95 backdrop-blur-sm flex items-center justify-center p-6"
    >
      <motion.div
        initial={{ scale: 0.8, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="w-full max-w-md space-y-6"
      >
        {/* Header */}
        <div className="text-center space-y-2">
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="flex justify-center"
          >
            <div className="p-4 rounded-full bg-white/20">
              <AlertTriangle className="w-16 h-16 text-white" />
            </div>
          </motion.div>
          <h1 className="text-3xl text-white">CRITICAL ALERT</h1>
          <p className="text-sm text-white/80">Emergency Broadcast from HQ Command</p>
        </div>

        {/* Message */}
        <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 border-2 border-white/30">
          <p className="text-white text-center leading-relaxed">{message}</p>
        </div>

        {/* Instructions */}
        <div className="bg-white/10 backdrop-blur-md rounded-lg p-4 border border-white/30">
          <p className="text-sm text-white/90 text-center">
            This is an official communication from Command Center. Follow all instructions immediately.
          </p>
        </div>

        {/* Acknowledge Button */}
        <Button
          onClick={onClose}
          className="w-full bg-white hover:bg-white/90 text-red-500 h-14 shadow-lg"
        >
          <X className="w-5 h-5 mr-2" />
          ACKNOWLEDGE & CLOSE
        </Button>

        {/* Footer */}
        <p className="text-xs text-center text-white/70">
          Issued: {new Date().toLocaleString()}
        </p>
      </motion.div>
    </motion.div>
  );
}
