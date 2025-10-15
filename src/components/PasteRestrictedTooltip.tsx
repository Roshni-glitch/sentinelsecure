import { motion } from "motion/react";
import { Shield, XCircle } from "lucide-react";

export function PasteRestrictedTooltip() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="absolute -top-12 left-1/2 transform -translate-x-1/2 z-10"
    >
      <div className="bg-red-500 text-white px-3 py-2 rounded-lg shadow-lg flex items-center gap-2 whitespace-nowrap">
        <XCircle className="w-4 h-4" />
        <span className="text-xs">Copy/Paste Restricted by Policy</span>
      </div>
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-full">
        <div className="border-8 border-transparent border-t-red-500" />
      </div>
    </motion.div>
  );
}
