import { useState } from "react";
import { ArrowLeft, Bot, Send, Shield, Cpu } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";

interface ChatbotScreenProps {
  onBack: () => void;
}

const initialMessages = [
  {
    id: "1",
    content: "Hello, I'm your secure AI assistant. All conversations are processed locally on your device. How can I help you today?",
    isBot: true,
    time: "Now",
  },
];

const sampleResponses = [
  "I can help you with secure communication protocols, operational procedures, or answer questions about system features.",
  "Based on your security clearance, I have access to tactical information and mission briefings. What would you like to know?",
  "I'm processing your request locally. Your data never leaves this device.",
  "For classified information, please use the secure channel encryption. Would you like me to guide you through the process?",
];

export function ChatbotScreen({ onBack }: ChatbotScreenProps) {
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;

    // Add user message
    const userMessage = {
      id: Date.now().toString(),
      content: input,
      isBot: false,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");

    // Simulate bot response
    setTimeout(() => {
      const botMessage = {
        id: (Date.now() + 1).toString(),
        content: sampleResponses[Math.floor(Math.random() * sampleResponses.length)],
        isBot: true,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };
      setMessages((prev) => [...prev, botMessage]);
    }, 1000);
  };

  return (
    <div className="h-screen w-full bg-[#0a0414] flex flex-col">
      {/* Header */}
      <div className="bg-[#1a0f2e] border-b border-[#8b5cf6]/20 px-4 py-4">
        <div className="flex items-center gap-3 mb-2">
          <button onClick={onBack} className="text-[#9ca3af] hover:text-white">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <Bot className="w-6 h-6 text-[#8b5cf6]" />
              <h2 className="text-white">Secure AI Assistant</h2>
            </div>
            <p className="text-xs text-[#9ca3af]">Local processing only</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Badge className="bg-green-500/20 text-green-500 border-green-500/30 text-xs">
            <Cpu className="w-3 h-3 mr-1" />
            On-Device Processing
          </Badge>
          <Badge className="bg-[#8b5cf6]/20 text-[#8b5cf6] border-[#8b5cf6]/30 text-xs">
            <Shield className="w-3 h-3 mr-1" />
            Encrypted
          </Badge>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.isBot ? "justify-start" : "justify-end"}`}
          >
            <div
              className={`max-w-[80%] rounded-lg px-4 py-3 ${
                msg.isBot
                  ? "bg-[#1a0f2e] text-white border border-[#8b5cf6]/20"
                  : "bg-gradient-to-r from-[#6c4ab6] to-[#8b5cf6] text-white"
              }`}
            >
              {msg.isBot && (
                <div className="flex items-center gap-2 mb-2">
                  <Bot className="w-4 h-4 text-[#8b5cf6]" />
                  <span className="text-xs text-[#8b5cf6]">AI Assistant</span>
                </div>
              )}
              <p className="text-sm">{msg.content}</p>
              <p className="text-xs opacity-70 mt-1">{msg.time}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Info Banner */}
      <div className="bg-[#1a0f2e]/50 border-t border-[#8b5cf6]/20 px-4 py-2">
        <p className="text-xs text-center text-[#9ca3af] flex items-center justify-center gap-1">
          <Shield className="w-3 h-3" />
          All data stays on-device • Zero data transmission to external servers
        </p>
      </div>

      {/* Input Area */}
      <div className="bg-[#1a0f2e] border-t border-[#8b5cf6]/20 p-4">
        <div className="flex items-center gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSend()}
            placeholder="Ask anything (processed locally)..."
            className="bg-[#0a0414] border-[#8b5cf6]/30 text-white placeholder:text-[#9ca3af] focus:border-[#8b5cf6]"
          />
          <Button
            onClick={handleSend}
            disabled={!input.trim()}
            size="icon"
            className="bg-gradient-to-r from-[#6c4ab6] to-[#8b5cf6] hover:from-[#7c5ac6] hover:to-[#9b6cf6] text-white disabled:opacity-50"
          >
            <Send className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
