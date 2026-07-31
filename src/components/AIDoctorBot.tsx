import React, { useState } from "react";
import { ChatMessage } from "../types";
import { Bot, Send, Sparkles, Loader2, User } from "lucide-react";

export const AIDoctorBot: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      sender: "bot",
      text: "أهلاً بك! أنا المساعد الذكي المخصص لنظام 'الطيبات والخبيثات' وفق منهج الدكتور ضياء عوضي. اسألني عن أي طعام، طريقة طهي، أو كيف تتخلص من مشاكل القولون والهضم بالأغذية الفطرية.",
      timestamp: new Date().toLocaleTimeString("ar-EG", { hour: "2-digit", minute: "2-digit" }),
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const quickQuestions = [
    "كيف أبدأ في تطبيق نظام الطيبات اليوم؟",
    "لماذا يمنع د. ضياء الزيوت النباتية والسمن الصناعي؟",
    "ما هي فوائد السمن البلدي وزيت الزيتون للقولون؟",
    "ما هو البديل الطيب الآمن للسكر الأبيض؟",
  ];

  const handleSendMessage = async (customText?: string) => {
    const textToSend = customText || input;
    if (!textToSend.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: "u-" + Date.now(),
      sender: "user",
      text: textToSend,
      timestamp: new Date().toLocaleTimeString("ar-EG", { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!customText) setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/gemini/ask-bot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: textToSend }),
      });

      if (!response.ok) {
        throw new Error("حدث خطأ أثناء التواصل مع المساعد الذكي.");
      }

      const data = await response.json();

      const botMsg: ChatMessage = {
        id: "b-" + Date.now(),
        sender: "bot",
        text: data.answer,
        timestamp: new Date().toLocaleTimeString("ar-EG", { hour: "2-digit", minute: "2-digit" }),
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (error: any) {
      setMessages((prev) => [
        ...prev,
        {
          id: "err-" + Date.now(),
          sender: "bot",
          text: "عذراً، حدث خطأ أثناء جلب الإجابة. يرجى المحاولة مرة أخرى.",
          timestamp: new Date().toLocaleTimeString("ar-EG", { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4 flex flex-col h-[75vh]">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-800 to-teal-900 text-white rounded-3xl p-5 shadow-sm flex items-center gap-3">
        <div className="p-2.5 rounded-2xl bg-white/10 backdrop-blur-md">
          <Bot className="w-7 h-7 text-amber-300 animate-bounce" />
        </div>
        <div>
          <h2 className="text-lg font-bold">مستشار الطيبات الذكي (د. ضياء عوضي AI)</h2>
          <p className="text-xs text-emerald-100">استفسر عن قواعد التغذية الفطرية وإجابات التساؤلات الصحبة</p>
        </div>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 bg-white rounded-3xl border border-slate-200 p-4 overflow-y-auto space-y-3 shadow-inner">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-start gap-2.5 ${
              msg.sender === "user" ? "flex-row-reverse" : "flex-row"
            }`}
          >
            <div
              className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                msg.sender === "user"
                  ? "bg-slate-800 text-white"
                  : "bg-emerald-700 text-amber-300 shadow-2xs"
              }`}
            >
              {msg.sender === "user" ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
            </div>

            <div
              className={`max-w-[82%] p-3.5 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                msg.sender === "user"
                  ? "bg-emerald-800 text-white font-medium rounded-tl-none"
                  : "bg-slate-100 text-slate-800 font-medium rounded-tr-none border border-slate-200/70"
              }`}
            >
              <p className="whitespace-pre-line">{msg.text}</p>
              <span className="text-[10px] opacity-70 block mt-1 text-left">
                {msg.timestamp}
              </span>
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex items-center gap-2 text-slate-500 text-xs font-semibold p-2">
            <Loader2 className="w-4 h-4 animate-spin text-emerald-600" />
            <span>المساعد يفكر ويستحضر إرشادات د. ضياء عوضي...</span>
          </div>
        )}
      </div>

      {/* Quick suggestions */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        {quickQuestions.map((q, idx) => (
          <button
            key={idx}
            onClick={() => handleSendMessage(q)}
            className="text-xs bg-emerald-50 hover:bg-emerald-100 text-emerald-900 px-3 py-1.5 rounded-xl border border-emerald-200 whitespace-nowrap cursor-pointer transition-colors"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Input Box */}
      <div className="relative">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
          placeholder="اكتب سؤالك هنا لمستشار الطيبات..."
          className="w-full pr-4 pl-14 py-3.5 rounded-2xl bg-white border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 text-sm font-medium text-slate-900 shadow-xs"
        />
        <button
          onClick={() => handleSendMessage()}
          disabled={loading || !input.trim()}
          className="absolute left-2 top-1/2 -translate-y-1/2 p-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white disabled:opacity-40 transition-all cursor-pointer"
        >
          <Send className="w-4 h-4 rotate-180" />
        </button>
      </div>
    </div>
  );
};
