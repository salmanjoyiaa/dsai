"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Send, X, MessageCircle, Minimize2, Maximize2 } from "lucide-react"

interface Message {
  id: string
  type: "user" | "bot"
  content: string
  timestamp: Date
}

const PREDEFINED_RESPONSES: { [key: string]: string } = {
  greeting:
    "Hello! I'm Dream State AI's assistant. I can help you with information about our AI solutions, schedule a consultation, or answer questions about our services. What would you like to know?",
  services:
    "We offer comprehensive AI solutions including:\n- Custom AI Development\n- AI Automation & Workflows\n- AI Agents & Chatbots\n- Computer Vision Systems\n- Data Analytics & Dashboards\n\nWould you like to learn more about any of these?",
  consultation:
    "I'd be happy to help you schedule a consultation! You can book directly through our booking form, or I can collect your information and have our team contact you. What's your preferred date and time?",
  pricing:
    "Our pricing is customized based on your specific needs and project scope. We offer flexible engagement models. I recommend scheduling a consultation to discuss your budget and requirements.",
  timeline:
    "Project timelines typically range from 2-6 weeks depending on complexity. We follow an agile approach with regular check-ins. Would you like to discuss your specific timeline?",
  default:
    "That's a great question! For more detailed information, I recommend scheduling a consultation with our expert team. Would you like to book a time to chat?",
}

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      type: "bot",
      content: PREDEFINED_RESPONSES.greeting,
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const generateResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase()

    if (lowerMessage.includes("service") || lowerMessage.includes("offer") || lowerMessage.includes("do you")) {
      return PREDEFINED_RESPONSES.services
    }
    if (lowerMessage.includes("consult") || lowerMessage.includes("meeting") || lowerMessage.includes("book")) {
      return PREDEFINED_RESPONSES.consultation
    }
    if (lowerMessage.includes("price") || lowerMessage.includes("cost") || lowerMessage.includes("afford")) {
      return PREDEFINED_RESPONSES.pricing
    }
    if (lowerMessage.includes("time") || lowerMessage.includes("timeline") || lowerMessage.includes("how long")) {
      return PREDEFINED_RESPONSES.timeline
    }
    return PREDEFINED_RESPONSES.default
  }

  const handleSendMessage = async () => {
    if (!input.trim()) return

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: input,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    // Simulate thinking time
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        type: "bot",
        content: generateResponse(input),
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, botResponse])
      setIsLoading(false)
    }, 800)
  }

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-br from-primary to-accent rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-110 flex items-center justify-center text-primary-foreground z-40 animate-float-slow"
        aria-label="Open AI Chat"
      >
        <MessageCircle className="w-6 h-6" />
      </button>
    )
  }

  return (
    <div
      className={`fixed bottom-6 right-6 w-80 sm:w-96 max-w-[calc(100vw-48px)] bg-card rounded-2xl shadow-2xl border border-border/50 transition-all duration-300 z-50 flex flex-col ${
        isMinimized ? "h-16" : "h-[500px] sm:h-[600px]"
      } animate-slideInRight`}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border/50 bg-gradient-to-r from-primary/10 to-accent/10 rounded-t-2xl">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
            <MessageCircle className="w-5 h-5 text-primary-foreground" />
          </div>
          {!isMinimized && (
            <div>
              <p className="font-semibold text-foreground text-sm">Dream State AI</p>
              <p className="text-xs text-muted-foreground">Always here to help</p>
            </div>
          )}
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setIsMinimized(!isMinimized)}
            className="p-2 hover:bg-muted rounded-lg transition-colors"
            aria-label={isMinimized ? "Maximize chat window" : "Minimize chat window"}
          >
            {isMinimized ? <Maximize2 className="w-4 h-4" /> : <Minimize2 className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setIsOpen(false)}
            className="p-2 hover:bg-muted rounded-lg transition-colors"
            aria-label="Close chat window"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {!isMinimized && (
        <>
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.type === "user" ? "justify-end" : "justify-start"} animate-fadeInUp`}
              >
                <div
                  className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${
                    message.type === "user"
                      ? "bg-primary text-primary-foreground rounded-br-none"
                      : "bg-muted text-foreground rounded-bl-none"
                  } text-sm leading-relaxed`}
                >
                  {message.content}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-muted text-foreground px-4 py-2 rounded-2xl rounded-bl-none">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-muted-foreground rounded-full animate-pulse"></div>
                    <div
                      className="w-2 h-2 bg-muted-foreground rounded-full animate-pulse"
                      style={{ animationDelay: "0.2s" }}
                    ></div>
                    <div
                      className="w-2 h-2 bg-muted-foreground rounded-full animate-pulse"
                      style={{ animationDelay: "0.4s" }}
                    ></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t border-border/50 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && handleSendMessage()}
              placeholder="Ask me anything..."
              maxLength={500}
              aria-label="Type your message to the AI chatbot"
              className="flex-1 px-4 py-2 bg-muted rounded-lg border border-border/50 text-sm focus:outline-none focus:ring-2 focus:ring-primary transition-all"
            />
            <Button
              onClick={handleSendMessage}
              disabled={!input.trim() || isLoading}
              size="sm"
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
              aria-label="Send message"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </>
      )}
    </div>
  )
}
