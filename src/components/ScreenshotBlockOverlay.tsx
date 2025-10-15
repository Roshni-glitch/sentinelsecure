import { AlertTriangle, X } from "lucide-react";
import { motion } from "motion/react";
import { Button } from "./ui/button";

interface ScreenshotBlockOverlayProps {
  onClose: () => void;
}

export function ScreenshotBlockOverlay({ onClose }: ScreenshotBlockOverlayProps) {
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
              rotate: [0, -10, 10, -10, 0],
            }}
            transition={{
              duration: 0.5,
              repeat: 3,
            }}
            className="flex justify-center"
          >
            <div className="p-4 rounded-full bg-white/20">
              <AlertTriangle className="w-16 h-16 text-white" />
            </div>
          </motion.div>
          <h1 className="text-2xl text-white">SECURITY POLICY VIOLATION</h1>
        </div>

        {/* Message */}
        <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 border-2 border-white/30 space-y-4">
          <div className="space-y-2">
            <p className="text-white text-center leading-relaxed">
              Screenshot Blocked
            </p>
            <p className="text-sm text-white/80 text-center">
              Screen capture is prohibited by security policy. This action has been logged and reported to Command Center.
            </p>
          </div>

          <div className="bg-red-900/30 rounded p-3">
            <p className="text-xs text-white/90">
              <strong>Action Taken:</strong> Screenshot attempt blocked
            </p>
            <p className="text-xs text-white/90">
              <strong>Logged:</strong> {new Date().toLocaleString()}
            </p>
            <p className="text-xs text-white/90">
              <strong>Status:</strong> Violation recorded in audit trail
            </p>
          </div>
        </div>

        {/* Warning */}
        <div className="bg-white/10 backdrop-blur-md rounded-lg p-4 border border-white/30">
          <p className="text-sm text-white/90 text-center">
            Repeated violations may result in access revocation. All screen capture attempts are monitored.
          </p>
        </div>

        {/* Acknowledge Button */}
        <Button
          onClick={onClose}
          className="w-full bg-white hover:bg-white/90 text-red-500 h-14 shadow-lg"
        >
          <X className="w-5 h-5 mr-2" />
          ACKNOWLEDGE VIOLATION
        </Button>
      </motion.div>
    </motion.div>
  );
}
