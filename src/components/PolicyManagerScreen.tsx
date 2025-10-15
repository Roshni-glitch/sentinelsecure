import { useState } from "react";
import { ArrowLeft, Shield, Save, CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { Input } from "./ui/input";
import { Alert, AlertDescription } from "./ui/alert";

interface PolicyManagerScreenProps {
  onBack: () => void;
}

export function PolicyManagerScreen({ onBack }: PolicyManagerScreenProps) {
  const [bannedKeywords, setBannedKeywords] = useState(
    "confidential operation\nclassified\ntop secret\nrestricted\nfor official use only"
  );
  const [allowedFileTypes, setAllowedFileTypes] = useState(".pdf, .docx, .xlsx, .jpg, .png");
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSave = () => {
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 5000);
  };

  return (
    <div className="h-screen w-full bg-[#0a0414] flex flex-col overflow-hidden">
      {/* Header */}
      <div className="bg-[#1a0f2e] border-b border-[#8b5cf6]/20 px-6 py-4">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="text-[#9ca3af] hover:text-white">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-gradient-to-br from-[#6c4ab6] to-[#8b5cf6]">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl text-white">Policy Manager</h1>
              <p className="text-sm text-[#9ca3af]">Configure Compliance Rules</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Success Alert */}
          {showSuccess && (
            <Alert className="bg-green-500/10 border-green-500/30">
              <CheckCircle2 className="h-4 w-4 text-green-500" />
              <AlertDescription className="text-green-500">
                Policies updated successfully! Changes are now enforced globally across all devices in real-time.
              </AlertDescription>
            </Alert>
          )}

          {/* Banned Keywords */}
          <Card className="bg-[#1a0f2e] border-[#8b5cf6]/20">
            <CardHeader>
              <CardTitle className="text-white">Banned Keywords List</CardTitle>
              <p className="text-sm text-[#9ca3af]">
                Enter MoD-defined restricted terms (one per line). Messages containing these terms will be automatically blocked.
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                value={bannedKeywords}
                onChange={(e) => setBannedKeywords(e.target.value)}
                className="bg-[#0a0414] border-[#8b5cf6]/30 text-white placeholder:text-[#9ca3af] min-h-[200px] font-mono text-sm"
                placeholder="Enter banned keywords, one per line..."
              />
              <div className="flex items-center gap-2 text-xs text-[#9ca3af]">
                <Shield className="w-4 h-4" />
                <span>
                  Current count: {bannedKeywords.split("\n").filter((k) => k.trim()).length} keywords
                </span>
              </div>
            </CardContent>
          </Card>

          {/* Allowed File Types */}
          <Card className="bg-[#1a0f2e] border-[#8b5cf6]/20">
            <CardHeader>
              <CardTitle className="text-white">Allowed File Types</CardTitle>
              <p className="text-sm text-[#9ca3af]">
                Specify approved file extensions for secure file sharing. All other types will be blocked.
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <Input
                value={allowedFileTypes}
                onChange={(e) => setAllowedFileTypes(e.target.value)}
                className="bg-[#0a0414] border-[#8b5cf6]/30 text-white placeholder:text-[#9ca3af]"
                placeholder="e.g., .pdf, .docx, .xlsx"
              />
              <div className="flex items-center gap-2 text-xs text-[#9ca3af]">
                <Shield className="w-4 h-4" />
                <span>
                  Supported extensions: {allowedFileTypes.split(",").filter((t) => t.trim()).length}
                </span>
              </div>
            </CardContent>
          </Card>

          {/* Policy Preview */}
          <Card className="bg-[#1a0f2e] border-[#8b5cf6]/20">
            <CardHeader>
              <CardTitle className="text-white">Policy Preview</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="bg-[#0a0414] rounded-lg p-4 border border-[#8b5cf6]/20">
                <h4 className="text-sm text-white mb-2">Active Restrictions:</h4>
                <ul className="space-y-1 text-xs text-[#9ca3af]">
                  <li>• Content filtering for {bannedKeywords.split("\n").filter((k) => k.trim()).length} banned terms</li>
                  <li>• File type validation (allowing: {allowedFileTypes})</li>
                  <li>• Real-time enforcement on all connected devices</li>
                  <li>• Automatic logging of all violations</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Save Button */}
          <div className="flex justify-end">
            <Button
              onClick={handleSave}
              className="bg-gradient-to-r from-[#6c4ab6] to-[#8b5cf6] hover:from-[#7c5ac6] hover:to-[#9b6cf6] text-white px-8"
            >
              <Save className="w-4 h-4 mr-2" />
              UPDATE & ENFORCE POLICIES GLOBALLY
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
