import { useState } from "react";
import { ArrowLeft, AlertTriangle, Trash2, Radio } from "lucide-react";
import { Button } from "./ui/button";
import { Alert, AlertDescription } from "./ui/alert";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "./ui/alert-dialog";

interface EmergencyScreenProps {
  onBack: () => void;
}

export function EmergencyScreen({ onBack }: EmergencyScreenProps) {
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [tapCount, setTapCount] = useState(0);
  const [showSOSPrompt, setShowSOSPrompt] = useState(false);
  const [lastTapTime, setLastTapTime] = useState(0);

  const handleScreenTap = () => {
    const now = Date.now();
    
    // Reset if more than 1 second between taps
    if (now - lastTapTime > 1000) {
      setTapCount(1);
    } else {
      const newCount = tapCount + 1;
      setTapCount(newCount);
      
      // Show SOS prompt after 4 rapid taps
      if (newCount >= 4) {
        setShowSOSPrompt(true);
        setTapCount(0);
      }
    }
    
    setLastTapTime(now);
  };

  return (
    <>
      <div 
        className="h-screen w-full bg-[#0a0414] flex flex-col"
        onClick={handleScreenTap}
      >
        {/* Header */}
        <div className="bg-[#1a0f2e] border-b border-red-500/30 px-4 py-4">
          <div className="flex items-center gap-3">
            <button onClick={onBack} className="text-[#9ca3af] hover:text-white">
              <ArrowLeft className="w-6 h-6" />
            </button>
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-6 h-6 text-red-500" />
              <h2 className="text-red-500">CRITICAL ALERT MODE</h2>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col items-center justify-center p-6 space-y-8">
          {/* Warning Alert */}
          <Alert className="bg-red-500/10 border-red-500/30 max-w-md">
            <AlertTriangle className="h-4 w-4 text-red-500" />
            <AlertDescription className="text-red-500 text-sm">
              <p className="mb-2">
                Emergency protocols enable immediate security response actions. Use only in critical situations.
              </p>
              <p className="text-xs opacity-75">
                All actions are logged and reported to command.
              </p>
            </AlertDescription>
          </Alert>

          {/* Panic Button */}
          <div className="w-full max-w-md space-y-4">
            <div className="text-center mb-4">
              <h3 className="text-white mb-2">Panic Protocol</h3>
              <p className="text-sm text-[#9ca3af]">
                Activates immediate data wipe and silent alert
              </p>
            </div>

            <button
              onClick={() => setShowConfirmDialog(true)}
              className="w-full aspect-square max-w-xs mx-auto rounded-full bg-gradient-to-br from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 shadow-2xl shadow-red-500/50 flex flex-col items-center justify-center transition-all hover:scale-105 active:scale-95 border-4 border-red-400/30"
            >
              <AlertTriangle className="w-20 h-20 text-white mb-2" />
              <span className="text-white">ACTIVATE</span>
              <span className="text-white">PANIC PROTOCOL</span>
            </button>
          </div>

          {/* Hidden SOS Info */}
          <div className="w-full max-w-md bg-[#1a0f2e] rounded-lg p-4 border border-[#8b5cf6]/20">
            <div className="flex items-start gap-3">
              <Radio className="w-5 h-5 text-[#8b5cf6] mt-0.5" />
              <div>
                <h4 className="text-white text-sm mb-1">Hidden SOS Shortcut</h4>
                <p className="text-xs text-[#9ca3af]">
                  Rapidly tap the screen 4 times anywhere to trigger a silent SOS alert without activating full panic protocol.
                </p>
              </div>
            </div>
          </div>

          {/* Features */}
          <div className="w-full max-w-md space-y-2">
            <h4 className="text-sm text-[#9ca3af] mb-3">Emergency Actions Include:</h4>
            
            <div className="bg-[#1a0f2e] rounded-lg p-3 border border-[#8b5cf6]/20">
              <div className="flex items-center gap-3">
                <Trash2 className="w-4 h-4 text-red-500" />
                <div>
                  <p className="text-white text-sm">Secure Data Wipe</p>
                  <p className="text-xs text-[#9ca3af]">Irreversible local data deletion</p>
                </div>
              </div>
            </div>

            <div className="bg-[#1a0f2e] rounded-lg p-3 border border-[#8b5cf6]/20">
              <div className="flex items-center gap-3">
                <Radio className="w-4 h-4 text-red-500" />
                <div>
                  <p className="text-white text-sm">Silent Alert to HQ</p>
                  <p className="text-xs text-[#9ca3af]">Encrypted distress signal</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Confirmation Dialog */}
      <AlertDialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
        <AlertDialogContent className="bg-[#1a0f2e] border-red-500/30 text-white">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-red-500 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5" />
              Confirm Panic Protocol
            </AlertDialogTitle>
            <AlertDialogDescription asChild>
              <div className="text-[#9ca3af]">
                <p>This will immediately:</p>
                <ul className="list-disc list-inside mt-2 space-y-1 text-sm">
                  <li>Wipe all local data (IRREVERSIBLE)</li>
                  <li>Send silent alert to command center</li>
                  <li>Lock device until remote authorization</li>
                </ul>
                <p className="mt-3 text-red-400">
                  Are you sure you want to proceed?
                </p>
              </div>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="bg-[#0a0414] border-[#8b5cf6]/30 text-white hover:bg-[#2d1b4e] hover:text-white">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction className="bg-red-500 hover:bg-red-600 text-white">
              Confirm & Activate
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Hidden SOS Dialog */}
      <AlertDialog open={showSOSPrompt} onOpenChange={setShowSOSPrompt}>
        <AlertDialogContent className="bg-[#1a0f2e] border-[#f59e0b]/30 text-white">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-[#f59e0b] flex items-center gap-2">
              <Radio className="w-5 h-5" />
              Silent SOS Detected
            </AlertDialogTitle>
            <AlertDialogDescription asChild>
              <div className="text-[#9ca3af]">
                <p>You've triggered the hidden SOS shortcut. This will send a silent distress signal to command without wiping data.</p>
                <p className="mt-3 text-[#f59e0b]">
                  Send silent alert now?
                </p>
              </div>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="bg-[#0a0414] border-[#8b5cf6]/30 text-white hover:bg-[#2d1b4e] hover:text-white">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction className="bg-[#f59e0b] hover:bg-[#f59e0b]/80 text-white">
              Send Silent Alert
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
