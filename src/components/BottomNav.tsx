import React from "react";
import { Search, CheckCircle2, XCircle, Lightbulb, Calendar, Bot } from "lucide-react";

interface BottomNavProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: "checker", label: "الفاحص والبحث", icon: Search },
    { id: "tayyibat", label: "الطيبات", icon: CheckCircle2, badge: "مسموح" },
    { id: "khabaith", label: "الخبيثات", icon: XCircle, badge: "ممنوع" },
    { id: "tips", label: "النصائح", icon: Lightbulb },
    { id: "planner", label: "جدولي", icon: Calendar },
    { id: "ai-bot", label: "الذكاء الاصطناعي", icon: Bot },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-emerald-950/95 backdrop-blur-md border-t border-emerald-800/80 text-emerald-200">
      <div className="max-w-md mx-auto flex items-center justify-around px-1 py-1.5">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center justify-center py-1 px-1.5 rounded-xl transition-all relative ${
                isActive
                  ? "text-emerald-300 font-bold bg-emerald-900/90 shadow-sm"
                  : "text-emerald-400/80 hover:text-emerald-200 hover:bg-emerald-900/40"
              }`}
            >
              <div className="relative">
                <Icon className={`w-5 h-5 ${isActive ? "scale-110 text-amber-400" : ""}`} />
                {tab.id === "ai-bot" && (
                  <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                )}
              </div>
              <span className="text-[10px] mt-1 whitespace-nowrap leading-none font-medium">
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
