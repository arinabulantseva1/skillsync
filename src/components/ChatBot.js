import React, { useState, useRef, useEffect } from "react";
import {
  MessageCircle,
  Send,
  Bot,
  User,
  X,
  Lightbulb,
  BookOpen,
  Target,
} from "lucide-react";
import { generateChatResponse } from "../services/bedrockService.js";

const ChatBot = ({ onClose, analysisData }) => {
  const [isOpen, setIsOpen] = useState(true);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hi! I'm your AI career assistant. I can help you understand your gap analysis and provide personalised recommendations. What would you like to know?",
      sender: "bot",
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  const quickQuestions = [
    {
      icon: <Target className="w-4 h-4" />,
      text: "What should I focus on first?",
      query: "focus_priority",
    },
    {
      icon: <BookOpen className="w-4 h-4" />,
      text: "How to learn these skills effectively?",
      query: "learning_strategy",
    },
    {
      icon: <Lightbulb className="w-4 h-4" />,
      text: "Industry trends and future skills?",
      query: "industry_trends",
    },
  ];

  const generateBotResponse = (userMessage) => {
    const message = userMessage.toLowerCase();

    // Simulate AI responses based on analysis data
    if (
      message.includes("focus") ||
      message.includes("priority") ||
      message.includes("first")
    ) {
      return {
        text: "Based on your analysis, I recommend focusing on these priorities:\n\n📍 **Immediate (Next 30 days):**\n• Docker Fundamentals - This is essential for modern deployment and will make you more competitive\n• Advanced SQL - Strengthening this will boost your data analysis capabilities\n\n🎯 **Why these first?**\n• Docker has the highest ROI for your target role\n• SQL improvement will complement your existing Python skills\n• Both are foundational for the other skills in your roadmap\n\nWould you like specific learning resources for either of these?",
        suggestions: [
          "Docker learning resources",
          "SQL practice platforms",
          "Time management tips",
        ],
      };
    }

    if (
      message.includes("learn") ||
      message.includes("study") ||
      message.includes("resource")
    ) {
      return {
        text: "Here's my recommended learning strategy:\n\n📚 **For Technical Skills:**\n• Use hands-on projects (build, don't just read)\n• Follow the 70-20-10 rule: 70% practice, 20% learning from others, 10% formal training\n• Join communities (Discord servers, Reddit, Stack Overflow)\n\n🎮 **Effective Learning Methods:**\n• Docker: Start with Docker tutorial + deploy a personal project\n• SQL: Use platforms like HackerRank SQL, LeetCode Database\n• System Design: Read \"Designing Data-Intensive Applications\"\n\n⏰ **Time Management:**\n• Study 1-2 hours daily consistently rather than cramming\n• Use spaced repetition for retention\n\nWhat specific skill would you like a detailed learning plan for?",
        suggestions: [
          "Docker learning plan",
          "SQL improvement plan",
          "Study schedule help",
        ],
      };
    }

    if (
      message.includes("trend") ||
      message.includes("future") ||
      message.includes("industry")
    ) {
      return {
        text: "🚀 **Current Industry Trends (2024):**\n\n**High Demand Skills:**\n• AI/ML Engineering (GPT integration, RAG systems)\n• Cloud-Native Development (Kubernetes, microservices)\n• DevSecOps (security-first development)\n• Data Engineering (real-time analytics)\n\n**Emerging Technologies:**\n• WebAssembly for performance-critical apps\n• Edge Computing and IoT\n• Quantum Computing (early but growing)\n• No-code/Low-code platforms\n\n**Your Positioning:**\nBased on your profile, you're well-positioned for the AI/Cloud intersection. Your Python + planned Docker/Kubernetes skills put you in a sweet spot.\n\n**Future-Proofing Tip:** Focus on problem-solving and system thinking rather than just specific tools.",
        suggestions: [
          "AI integration skills",
          "Cloud career path",
          "Future learning roadmap",
        ],
      };
    }

    if (
      message.includes("gap") ||
      message.includes("weakness") ||
      message.includes("missing")
    ) {
      return {
        text: "🔍 **Your Gap Analysis Breakdown:**\n\n**Critical Gaps to Address:**\n• **Docker** - 95% of modern teams use containerization\n• **System Design** - Essential for senior roles, affects architecture decisions\n• **Cloud Architecture** - Industry standard, AWS/Azure knowledge highly valued\n\n**Nice-to-Have Gaps:**\n• Kubernetes - Important but Docker comes first\n• Advanced Project Management - You have leadership experience, this enhances it\n\n**Hidden Strengths:**\nYour combination of Python + Team Leadership is actually quite rare and valuable. Most developers lack leadership skills!\n\n**Strategic Advice:** Don't try to fill all gaps at once. Your 30-60-90 day plan is perfect for gradual skill building.\n\nWhich gap feels most intimidating to you?",
        suggestions: [
          "Docker getting started",
          "System design basics",
          "Cloud fundamentals",
        ],
      };
    }

    if (
      message.includes("job") ||
      message.includes("apply") ||
      message.includes("interview")
    ) {
      return {
        text: "🎯 **Job Search Strategy:**\n\n**With Your Current Skills (72% ready):**\n• Apply to mid-level positions now - don't wait for 100%\n• Highlight your leadership + technical combo\n• Target companies that value growth mindset\n\n**Interview Preparation:**\n• Practise system design questions (even basic ones)\n• Prepare leadership examples using STAR method\n• Show enthusiasm for learning Docker/Cloud\n\n**Application Tips:**\n• Mention ongoing Docker learning in cover letters\n• Create a portfolio project using your current skills\n• Network on LinkedIn with people in your target role\n\n**Timeline Suggestion:**\n• Weeks 1-2: Apply whilst learning Docker\n• Weeks 3-4: Add Docker project to portfolio\n• Month 2: Target more competitive positions\n\nWant help crafting your value proposition?",
        suggestions: [
          "Portfolio project ideas",
          "Interview prep plan",
          "LinkedIn optimisation",
        ],
      };
    }

    // Default response
    return {
      text: "I can help you with questions about your career analysis, skill gaps, learning strategies, and next steps. Here are some areas I can assist with:\n\n• **Gap Analysis** - Understanding what skills to develop\n• **Learning Strategy** - How to effectively acquire new skills  \n• **Career Planning** - Next steps and timeline\n• **Industry Insights** - Trends and opportunities\n• **Job Search** - When and how to apply\n\nWhat would you like to explore?",
      suggestions: [
        "My learning priorities",
        "Job search timing",
        "Skill gap explanation",
      ],
    };
  };

  const handleSend = async () => {
    if (!inputValue.trim()) return;

    const userMessage = {
      id: messages.length + 1,
      text: inputValue,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    const messageText = inputValue;
    setInputValue("");
    setIsTyping(true);

    try {
      // Use real AI response from Bedrock service
      const responseText = await generateChatResponse(
        messageText,
        analysisData
      );
      const botMessage = {
        id: messages.length + 2,
        text: responseText,
        sender: "bot",
        timestamp: new Date(),
        suggestions: generateSuggestions(messageText, analysisData),
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error("Chat response failed:", error);
      // Fallback to local response
      const botResponse = generateBotResponse(messageText);
      const botMessage = {
        id: messages.length + 2,
        text: botResponse.text,
        sender: "bot",
        timestamp: new Date(),
        suggestions: botResponse.suggestions,
      };

      setMessages((prev) => [...prev, botMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const generateSuggestions = (message, analysisData) => {
    const msg = message.toLowerCase();

    if (msg.includes("focus") || msg.includes("priority")) {
      return [
        "Learning timeline help",
        "Skill resource recommendations",
        "Internal opportunities",
      ];
    }

    if (msg.includes("learn") || msg.includes("develop")) {
      return [
        "Mentorship opportunities",
        "Project-based learning",
        "Company training programs",
      ];
    }

    if (msg.includes("gap") || msg.includes("skill")) {
      return [
        "Competency framework details",
        "Skill assessment tips",
        "Development planning",
      ];
    }

    return [
      "Career progression timeline",
      "Learning resource suggestions",
      "Internal networking tips",
    ];
  };

  const handleQuickQuestion = (question) => {
    setInputValue(question.text);
    handleSend();
  };

  const handleSuggestionClick = (suggestion) => {
    setInputValue(suggestion);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <div className="w-96 h-[600px] bg-slate-800 backdrop-blur-xl rounded-2xl border border-slate-600 shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-slate-600 bg-gradient-to-r from-blue-600 to-purple-600">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-white font-semibold">Career Assistant</h3>
              <p className="text-blue-100 text-xs">AI-powered guidance</p>
            </div>
          </div>
          <button
            onClick={() => {
              setIsOpen(false);
              onClose();
            }}
            className="w-8 h-8 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white transition-all"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Quick Questions */}
        {messages.length <= 1 && (
          <div className="p-4 border-b border-slate-600 bg-slate-700">
            <p className="text-white text-sm mb-3">Quick questions:</p>
            <div className="space-y-2">
              {quickQuestions.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handleQuickQuestion(q)}
                  className="w-full flex items-center gap-2 p-3 bg-slate-600 hover:bg-slate-500 rounded-xl border border-slate-500 text-left transition-all group"
                >
                  <div className="text-blue-400">{q.icon}</div>
                  <span className="text-white text-sm group-hover:text-blue-300">
                    {q.text}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-800">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${
                message.sender === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-[80%] ${
                  message.sender === "user" ? "order-2" : "order-1"
                }`}
              >
                <div
                  className={`flex items-start gap-3 ${
                    message.sender === "user" ? "flex-row-reverse" : ""
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      message.sender === "user"
                        ? "bg-gradient-to-br from-green-500 to-emerald-600"
                        : "bg-gradient-to-br from-blue-500 to-purple-600"
                    }`}
                  >
                    {message.sender === "user" ? (
                      <User className="w-4 h-4 text-white" />
                    ) : (
                      <Bot className="w-4 h-4 text-white" />
                    )}
                  </div>
                  <div
                    className={`rounded-2xl p-4 ${
                      message.sender === "user"
                        ? "bg-green-600 border border-green-500"
                        : "bg-slate-700 border border-slate-600"
                    }`}
                  >
                    <div className="text-white text-sm whitespace-pre-line">
                      {message.text}
                    </div>
                    {message.suggestions && (
                      <div className="mt-3 space-y-2">
                        <p className="text-slate-300 text-xs">Suggestions:</p>
                        {message.suggestions.map((suggestion, idx) => (
                          <button
                            key={idx}
                            onClick={() => handleSuggestionClick(suggestion)}
                            className="block w-full text-left px-3 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg text-white text-xs transition-all border border-blue-500"
                          >
                            {suggestion}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
                <div
                  className={`text-slate-400 text-xs mt-2 ${
                    message.sender === "user" ? "text-right" : ""
                  }`}
                >
                  {message.timestamp.toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </div>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex justify-start">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                  <Bot className="w-4 h-4 text-white" />
                </div>
                <div className="bg-slate-700 border border-slate-600 rounded-2xl p-4">
                  <div className="flex space-x-2">
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"></div>
                    <div
                      className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"
                      style={{ animationDelay: "0.1s" }}
                    ></div>
                    <div
                      className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"
                      style={{ animationDelay: "0.2s" }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-4 border-t border-slate-600 bg-slate-800">
          <div className="flex gap-3">
            <textarea
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask about your career analysis..."
              className="flex-1 px-4 py-3 bg-slate-700 border border-slate-600 rounded-xl placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 resize-none"
              rows="2"
            />
            <button
              onClick={handleSend}
              disabled={!inputValue.trim()}
              className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${
                inputValue.trim()
                  ? "bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white"
                  : "bg-slate-600 text-slate-400 cursor-not-allowed"
              }`}
            >
              <Send className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Floating Chat Button Component
export const ChatBubble = ({ onClick }) => {
  const [isVisible, setIsVisible] = useState(true);

  return (
    <button
      onClick={onClick}
      className={`fixed bottom-6 right-6 z-40 w-14 h-14 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 rounded-full shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-110 ${
        isVisible
          ? "transform translate-y-0"
          : "transform translate-y-20 opacity-0"
      }`}
      style={{
        animation: "bounce 2s infinite",
      }}
    >
      <MessageCircle className="w-7 h-7 text-white" />
      <div className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
        <span className="text-white text-xs">💡</span>
      </div>

      <style jsx>{`
        @keyframes bounce {
          0%,
          20%,
          50%,
          80%,
          100% {
            transform: translateY(0);
          }
          40% {
            transform: translateY(-10px);
          }
          60% {
            transform: translateY(-5px);
          }
        }
      `}</style>
    </button>
  );
};

export default ChatBot;
