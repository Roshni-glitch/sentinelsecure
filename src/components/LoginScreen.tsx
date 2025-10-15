import { Shield, Lock } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface LoginScreenProps {
  onLogin: () => void;
}

export function LoginScreen({ onLogin }: LoginScreenProps) {
  return (
    <div className="h-screen w-full bg-[#0a0414] flex flex-col items-center justify-center relative overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1510511459019-5dda7724fd87?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZWN1cmUlMjB0ZWNobm9sb2d5JTIwbmV0d29ya3xlbnwxfHx8fDE3NjA0NTc3NjB8MA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Secure background"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0414] via-[#0a0414]/95 to-[#0a0414]" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-md px-6 space-y-8">
        {/* Logo and Title */}
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <div className="p-4 rounded-xl bg-gradient-to-br from-[#6c4ab6] to-[#8b5cf6] shadow-lg shadow-[#6c4ab6]/50">
              <Shield className="w-12 h-12 text-white" />
            </div>
          </div>
          <div>
            <h1 className="text-3xl text-white mb-2">SentinelSecure</h1>
            <p className="text-sm text-[#9ca3af]">High-Security Communication Platform</p>
          </div>
        </div>

        {/* Login Form */}
        <div className="space-y-6 bg-[#1a0f2e] rounded-lg p-6 border border-[#8b5cf6]/20 shadow-xl">
          <div className="space-y-2">
            <Label htmlFor="username" className="text-white">User ID / Username</Label>
            <Input
              id="username"
              placeholder="Enter your ID"
              className="bg-[#0a0414] border-[#8b5cf6]/30 text-white placeholder:text-[#9ca3af] focus:border-[#8b5cf6]"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password" className="text-white">Password</Label>
            <Input
              id="password"
              type="password"
              placeholder="Enter your password"
              className="bg-[#0a0414] border-[#8b5cf6]/30 text-white placeholder:text-[#9ca3af] focus:border-[#8b5cf6]"
            />
          </div>

          <Button
            onClick={onLogin}
            className="w-full bg-gradient-to-r from-[#6c4ab6] to-[#8b5cf6] hover:from-[#7c5ac6] hover:to-[#9b6cf6] text-white shadow-lg shadow-[#6c4ab6]/30"
          >
            <Lock className="w-4 h-4 mr-2" />
            Secure Login
          </Button>
        </div>

        {/* Footer */}
        <div className="text-center">
          <p className="text-xs text-[#9ca3af]">
            Classified System • Authorized Personnel Only
          </p>
        </div>
      </div>
    </div>
  );
}
