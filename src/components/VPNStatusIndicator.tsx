import { Shield, AlertTriangle } from "lucide-react";
import { motion } from "motion/react";
import { Badge } from "./ui/badge";

interface VPNStatusIndicatorProps {
  isActive: boolean;
}

export function VPNStatusIndicator({ isActive }: VPNStatusIndicatorProps) {
  if (isActive) {
    return (
      <Badge className="bg-[#06b6d4]/20 text-[#06b6d4] border-[#06b6d4]/30 flex items-center gap-1.5">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [1, 0.7, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Shield className="w-3 h-3" />
        </motion.div>
        <span className="text-xs">VPN ACTIVE</span>
      </Badge>
    );
  }

  return (
    <Badge className="bg-red-500/20 text-red-500 border-red-500/30 flex items-center gap-1.5">
      <AlertTriangle className="w-3 h-3" />
      <span className="text-xs">CONNECTION INSECURE</span>
    </Badge>
  );
}
