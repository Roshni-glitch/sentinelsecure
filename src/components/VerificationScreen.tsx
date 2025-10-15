import { useState } from "react";
import { Shield, Fingerprint, Smartphone } from "lucide-react";
import { Button } from "./ui/button";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "./ui/input-otp";

interface VerificationScreenProps {
  onVerify: () => void;
}

export function VerificationScreen({ onVerify }: VerificationScreenProps) {
  const [otpValue, setOtpValue] = useState("");

  const handleBiometrics = () => {
    // Simulate biometric authentication
    onVerify();
  };

  return (
    <div className="h-screen w-full bg-[#0a0414] flex flex-col">
      {/* Header */}
      <div className="border-b border-[#8b5cf6]/20 bg-[#1a0f2e] px-6 py-4">
        <div className="flex items-center gap-3">
          <Shield className="w-6 h-6 text-[#8b5cf6]" />
          <div>
            <h2 className="text-white">Identity Verification</h2>
            <p className="text-sm text-[#9ca3af]">Zero-Trust Security Check</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-6">
        <div className="w-full max-w-md space-y-8">
          {/* Security Status */}
          <div className="bg-[#1a0f2e] rounded-lg p-6 border border-[#8b5cf6]/20">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-[#8b5cf6]/20">
                <Smartphone className="w-5 h-5 text-[#8b5cf6]" />
              </div>
              <div>
                <p className="text-white">Multi-Factor Authentication</p>
                <p className="text-xs text-[#9ca3af]">Step 2 of 3</p>
              </div>
            </div>

            {/* OTP Input */}
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm text-[#9ca3af]">Enter 6-digit OTP code</label>
                <div className="flex justify-center">
                  <InputOTP
                    maxLength={6}
                    value={otpValue}
                    onChange={setOtpValue}
                  >
                    <InputOTPGroup>
                      <InputOTPSlot index={0} className="bg-[#0a0414] border-[#8b5cf6]/30 text-white" />
                      <InputOTPSlot index={1} className="bg-[#0a0414] border-[#8b5cf6]/30 text-white" />
                      <InputOTPSlot index={2} className="bg-[#0a0414] border-[#8b5cf6]/30 text-white" />
                      <InputOTPSlot index={3} className="bg-[#0a0414] border-[#8b5cf6]/30 text-white" />
                      <InputOTPSlot index={4} className="bg-[#0a0414] border-[#8b5cf6]/30 text-white" />
                      <InputOTPSlot index={5} className="bg-[#0a0414] border-[#8b5cf6]/30 text-white" />
                    </InputOTPGroup>
                  </InputOTP>
                </div>
              </div>

              <Button
                onClick={onVerify}
                disabled={otpValue.length !== 6}
                className="w-full bg-gradient-to-r from-[#6c4ab6] to-[#8b5cf6] hover:from-[#7c5ac6] hover:to-[#9b6cf6] text-white disabled:opacity-50"
              >
                Verify Code
              </Button>
            </div>
          </div>

          {/* Biometric Option */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#8b5cf6]/20" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-[#0a0414] px-2 text-[#9ca3af]">Or</span>
            </div>
          </div>

          <Button
            onClick={handleBiometrics}
            variant="outline"
            className="w-full bg-[#1a0f2e] border-[#8b5cf6]/30 text-white hover:bg-[#2d1b4e] hover:text-white"
          >
            <Fingerprint className="w-5 h-5 mr-2 text-[#8b5cf6]" />
            Use Biometric Authentication
          </Button>

          <p className="text-xs text-center text-[#9ca3af]">
            Biometric data is processed locally on your device
          </p>
        </div>
      </div>
    </div>
  );
}
