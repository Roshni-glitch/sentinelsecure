import { Reply, Star, Trash2, XCircle } from "lucide-react";
import { motion } from "motion/react";

interface MessageContextMenuProps {
  onClose: () => void;
  position: { x: number; y: number };
}

export function MessageContextMenu({ onClose, position }: MessageContextMenuProps) {
  const handleAction = (action: string) => {
    console.log("Action:", action);
    onClose();
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-40"
        onClick={onClose}
      />

      {/* Menu */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="fixed z-50 bg-[#1a0f2e] border border-[#8b5cf6]/30 rounded-lg shadow-xl overflow-hidden"
        style={{
          top: position.y,
          left: position.x,
          transform: "translate(-50%, -100%) translateY(-10px)",
        }}
      >
        <div className="p-2 space-y-1">
          <button
            onClick={() => handleAction("reply")}
            className="w-full flex items-center gap-3 px-4 py-2 text-white hover:bg-[#8b5cf6]/20 rounded transition-colors text-left"
          >
            <Reply className="w-4 h-4 text-[#8b5cf6]" />
            <span className="text-sm">Reply</span>
          </button>

          <button
            onClick={() => handleAction("star")}
            className="w-full flex items-center gap-3 px-4 py-2 text-white hover:bg-[#8b5cf6]/20 rounded transition-colors text-left"
          >
            <Star className="w-4 h-4 text-[#8b5cf6]" />
            <span className="text-sm">Star / Save Securely</span>
          </button>

          <button
            onClick={() => handleAction("delete")}
            className="w-full flex items-center gap-3 px-4 py-2 text-red-500 hover:bg-red-500/20 rounded transition-colors text-left"
          >
            <Trash2 className="w-4 h-4" />
            <span className="text-sm">Delete</span>
          </button>

          {/* Disabled/Blocked Options */}
          <div className="border-t border-[#8b5cf6]/20 pt-2 mt-2">
            <div className="px-4 py-2 opacity-40 cursor-not-allowed">
              <div className="flex items-center gap-3 mb-1">
                <XCircle className="w-4 h-4 text-[#9ca3af]" />
                <span className="text-sm text-[#9ca3af] line-through">Forward</span>
              </div>
              <div className="flex items-center gap-3 mb-1">
                <XCircle className="w-4 h-4 text-[#9ca3af]" />
                <span className="text-sm text-[#9ca3af] line-through">Share</span>
              </div>
              <div className="flex items-center gap-3">
                <XCircle className="w-4 h-4 text-[#9ca3af]" />
                <span className="text-sm text-[#9ca3af] line-through">Export</span>
              </div>
            </div>
            <p className="text-xs text-[#9ca3af] px-4 py-2 bg-[#0a0414] rounded mt-2">
              Blocked by security policy
            </p>
          </div>
        </div>
      </motion.div>
    </>
  );
}
