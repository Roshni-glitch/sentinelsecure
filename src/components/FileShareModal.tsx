import { useState } from "react";
import { Upload, FileText, Shield, CheckCircle2, XCircle, AlertTriangle, Loader2 } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { Button } from "./ui/button";
import { Alert, AlertDescription } from "./ui/alert";

interface FileShareModalProps {
  open: boolean;
  onClose: () => void;
}

type ScanStatus = "idle" | "scanning" | "safe" | "malware" | "blocked";

const blockedExtensions = [".exe", ".apk", ".bat", ".sh", ".dll"];

export function FileShareModal({ open, onClose }: FileShareModalProps) {
  const [selectedFile, setSelectedFile] = useState<string | null>(null);
  const [scanStatus, setScanStatus] = useState<ScanStatus>("idle");

  const handleFileSelect = (fileName: string) => {
    const fileExt = fileName.substring(fileName.lastIndexOf(".")).toLowerCase();
    
    // Check if file type is blocked
    if (blockedExtensions.includes(fileExt)) {
      setSelectedFile(fileName);
      setScanStatus("blocked");
      return;
    }

    setSelectedFile(fileName);
    setScanStatus("scanning");

    // Simulate AI threat scan
    setTimeout(() => {
      // Randomly determine safe or malware for demo
      const isSafe = Math.random() > 0.2; // 80% safe
      setScanStatus(isSafe ? "safe" : "malware");
    }, 2000);
  };

  const handleReset = () => {
    setSelectedFile(null);
    setScanStatus("idle");
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="bg-[#1a0f2e] border-[#8b5cf6]/20 text-white max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-white">
            <Shield className="w-5 h-5 text-[#8b5cf6]" />
            Secure File Upload & Scan
          </DialogTitle>
          <DialogDescription className="text-[#9ca3af]">
            Upload and scan files with AI-powered threat detection before sharing
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* File Picker */}
          {!selectedFile && (
            <div
              onClick={() => handleFileSelect("mission_briefing.pdf")}
              className="border-2 border-dashed border-[#8b5cf6]/30 rounded-lg p-8 text-center hover:border-[#8b5cf6]/50 cursor-pointer transition-colors"
            >
              <Upload className="w-12 h-12 text-[#8b5cf6] mx-auto mb-3" />
              <p className="text-white mb-1">Click to select file</p>
              <p className="text-xs text-[#9ca3af]">Max size: 50MB</p>
            </div>
          )}

          {/* File Selected */}
          {selectedFile && (
            <div className="bg-[#0a0414] rounded-lg p-4 border border-[#8b5cf6]/20">
              <div className="flex items-center gap-3 mb-3">
                <FileText className="w-8 h-8 text-[#8b5cf6]" />
                <div className="flex-1 min-w-0">
                  <p className="text-white text-sm truncate">{selectedFile}</p>
                  <p className="text-xs text-[#9ca3af]">2.4 MB</p>
                </div>
              </div>

              {/* Scan Status */}
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#9ca3af]">AI Threat Scan Status:</span>
                </div>

                {scanStatus === "scanning" && (
                  <Alert className="bg-[#f59e0b]/10 border-[#f59e0b]/30">
                    <Loader2 className="h-4 w-4 text-[#f59e0b] animate-spin" />
                    <AlertDescription className="text-[#f59e0b] text-sm">
                      Scanning for threats and malware...
                    </AlertDescription>
                  </Alert>
                )}

                {scanStatus === "safe" && (
                  <>
                    <Alert className="bg-green-500/10 border-green-500/30">
                      <CheckCircle2 className="h-4 w-4 text-green-500" />
                      <AlertDescription className="text-green-500 text-sm">
                        SAFE: No threats detected. File approved for sharing.
                      </AlertDescription>
                    </Alert>
                    
                    {/* Export Restrictions */}
                    <div className="mt-3 p-3 bg-[#0a0414] rounded border border-[#8b5cf6]/20">
                      <p className="text-xs text-[#9ca3af] mb-2">File Viewing Options:</p>
                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-white">Open in SentinelSecure Viewer</span>
                          <CheckCircle2 className="w-3 h-3 text-green-500" />
                        </div>
                        <div className="flex items-center justify-between text-xs opacity-40">
                          <span className="text-[#9ca3af] line-through">Save to Photo Library</span>
                          <XCircle className="w-3 h-3 text-red-500" />
                        </div>
                        <div className="flex items-center justify-between text-xs opacity-40">
                          <span className="text-[#9ca3af] line-through">Share to Drive</span>
                          <XCircle className="w-3 h-3 text-red-500" />
                        </div>
                        <div className="flex items-center justify-between text-xs opacity-40">
                          <span className="text-[#9ca3af] line-through">Send to Email</span>
                          <XCircle className="w-3 h-3 text-red-500" />
                        </div>
                      </div>
                      <p className="text-xs text-[#f59e0b] mt-2">
                        <Shield className="w-3 h-3 inline mr-1" />
                        Export blocked by containment policy
                      </p>
                    </div>
                  </>
                )}

                {scanStatus === "malware" && (
                  <Alert className="bg-red-500/10 border-red-500/30">
                    <XCircle className="h-4 w-4 text-red-500" />
                    <AlertDescription className="text-red-500 text-sm">
                      MALWARE DETECTED: File blocked and quarantined.
                    </AlertDescription>
                  </Alert>
                )}

                {scanStatus === "blocked" && (
                  <Alert className="bg-red-500/10 border-red-500/30">
                    <AlertTriangle className="h-4 w-4 text-red-500" />
                    <AlertDescription className="text-red-500 text-sm">
                      File Blocked: Unauthorized File Type (
                      {selectedFile.substring(selectedFile.lastIndexOf(".")).toUpperCase()})
                    </AlertDescription>
                  </Alert>
                )}
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-2 pt-2">
            {scanStatus === "safe" && (
              <>
                <Button
                  onClick={handleReset}
                  variant="outline"
                  className="flex-1 bg-[#0a0414] border-[#8b5cf6]/30 text-white hover:bg-[#2d1b4e] hover:text-white"
                >
                  Select Another
                </Button>
                <Button
                  onClick={onClose}
                  className="flex-1 bg-gradient-to-r from-[#6c4ab6] to-[#8b5cf6] hover:from-[#7c5ac6] hover:to-[#9b6cf6] text-white"
                >
                  <Shield className="w-4 h-4 mr-2" />
                  Send Securely
                </Button>
              </>
            )}

            {(scanStatus === "malware" || scanStatus === "blocked") && (
              <Button
                onClick={handleReset}
                variant="outline"
                className="w-full bg-[#0a0414] border-[#8b5cf6]/30 text-white hover:bg-[#2d1b4e] hover:text-white"
              >
                Try Another File
              </Button>
            )}

            {scanStatus === "idle" && (
              <Button
                onClick={onClose}
                variant="outline"
                className="w-full bg-[#0a0414] border-[#8b5cf6]/30 text-white hover:bg-[#2d1b4e] hover:text-white"
              >
                Cancel
              </Button>
            )}
          </div>

          <p className="text-xs text-[#9ca3af] text-center">
            All files are scanned with AI-powered threat detection
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
