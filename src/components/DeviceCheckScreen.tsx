import { useEffect, useState } from "react";
import { Shield, CheckCircle2, AlertTriangle, Loader2 } from "lucide-react";
import { motion } from "motion/react";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { Alert, AlertDescription } from "./ui/alert";

interface DeviceCheckScreenProps {
  onSuccess: () => void;
  simulateFailure?: "outdated" | "rooted" | null;
}

const checkSteps = [
  "Root/Jailbreak Detection...",
  "OS Patch Level Check...",
  "App Version Verification...",
  "Initial Identity Anchor (Blockchain)...",
];

export function DeviceCheckScreen({ onSuccess, simulateFailure = null }: DeviceCheckScreenProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [failed, setFailed] = useState(false);
  const [failureType, setFailureType] = useState<"outdated" | "rooted" | null>(null);

  useEffect(() => {
    if (failed) return;

    const stepDuration = 1500;
    const progressInterval = 50;
    const progressIncrement = 100 / (checkSteps.length * (stepDuration / progressInterval));

    const progressTimer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + progressIncrement;
        return next > 100 ? 100 : next;
      });
    }, progressInterval);

    const stepTimer = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev < checkSteps.length - 1) {
          return prev + 1;
        } else {
          clearInterval(stepTimer);
          clearInterval(progressTimer);
          
          // Check for simulated failure
          if (simulateFailure) {
            setTimeout(() => {
              setFailed(true);
              setFailureType(simulateFailure);
            }, 500);
          } else {
            setTimeout(() => {
              onSuccess();
            }, 1000);
          }
          
          return prev;
        }
      });
    }, stepDuration);

    return () => {
      clearInterval(stepTimer);
      clearInterval(progressTimer);
    };
  }, [onSuccess, simulateFailure, failed]);

  if (failed && failureType) {
    return (
      <div className="h-screen w-full bg-[#0a0414] flex flex-col items-center justify-center px-6">
        <div className="w-full max-w-md space-y-6">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="flex justify-center"
          >
            <div className="p-4 rounded-full bg-red-500/20">
              <AlertTriangle className="w-16 h-16 text-red-500" />
            </div>
          </motion.div>

          {failureType === "outdated" && (
            <Alert className="bg-[#1a0f2e] border-red-500/50">
              <AlertTriangle className="h-4 w-4 text-red-500" />
              <AlertDescription className="text-white">
                <h3 className="mb-2">ACCESS BLOCKED</h3>
                <p className="text-sm text-[#9ca3af] mb-4">
                  Mandatory Update Required. Your app or OS version is outdated and does not meet security compliance standards.
                </p>
                <Button className="w-full bg-red-500 hover:bg-red-600 text-white">
                  Update Now
                </Button>
              </AlertDescription>
            </Alert>
          )}

          {failureType === "rooted" && (
            <Alert className="bg-[#1a0f2e] border-red-500/50">
              <AlertTriangle className="h-4 w-4 text-red-500" />
              <AlertDescription className="text-white">
                <h3 className="mb-2">CRITICAL ALERT</h3>
                <p className="text-sm text-[#9ca3af] mb-4">
                  Device Compromise Detected. Root/Jailbreak detected. This device does not meet security requirements.
                </p>
                <Button className="w-full bg-red-500 hover:bg-red-600 text-white">
                  Contact HQ
                </Button>
              </AlertDescription>
            </Alert>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen w-full bg-[#0a0414] flex flex-col items-center justify-center px-6">
      <div className="w-full max-w-md space-y-8">
        {/* Logo */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="flex justify-center"
        >
          <div className="p-4 rounded-xl bg-gradient-to-br from-[#6c4ab6] to-[#8b5cf6] shadow-lg shadow-[#6c4ab6]/50">
            <Shield className="w-12 h-12 text-white" />
          </div>
        </motion.div>

        {/* Status */}
        <div className="text-center space-y-4">
          <h2 className="text-white">Device Security Verification</h2>
          <div className="space-y-3">
            {checkSteps.map((step, index) => (
              <motion.div
                key={step}
                initial={{ opacity: 0, x: -20 }}
                animate={{
                  opacity: index <= currentStep ? 1 : 0.3,
                  x: 0,
                }}
                transition={{ delay: index * 0.2 }}
                className="flex items-center gap-3 text-sm"
              >
                {index < currentStep ? (
                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                ) : index === currentStep ? (
                  <Loader2 className="w-5 h-5 text-[#8b5cf6] animate-spin" />
                ) : (
                  <div className="w-5 h-5 rounded-full border-2 border-[#2d1b4e]" />
                )}
                <span className={index <= currentStep ? "text-white" : "text-[#9ca3af]"}>
                  {index + 1}/4: {step}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <Progress value={progress} className="h-2 bg-[#1a0f2e]" />
          <p className="text-xs text-center text-[#9ca3af]">
            Verifying device security and compliance...
          </p>
        </div>
      </div>
    </div>
  );
}
