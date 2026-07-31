import React, { useState } from "react";
import { healthTipsList } from "../data/tipsData";
import { HealthTip } from "../types";
import { Lightbulb, ChevronDown, ChevronUp, Sparkles, CheckCircle2, HeartPulse, Sun, Moon, Droplet, Smile } from "lucide-react";

export const HealthTipsSection: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>("chewing-rule");

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "Smile":
        return Smile;
      case "Droplet":
        return Droplet;
      case "Sun":
        return Sun;
      case "Moon":
        return Moon;
      case "HeartPulse":
        return HeartPulse;
      default:
        return Sparkles;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-br from-amber-600 via-amber-700 to-yellow-800 text-white rounded-3xl p-6 shadow-md relative overflow-hidden">
        <div className="flex items-center gap-3 relative z-10">
          <div className="p-3 rounded-2xl bg-white/20 backdrop-blur-md">
            <Lightbulb className="w-8 h-8 text-amber-200" />
          </div>
          <div>
            <span className="text-xs uppercase tracking-wider font-bold opacity-90 block">
              دستور الصحة الفطرية
            </span>
            <h2 className="text-2xl font-bold tracking-tight">
              نصائح وقواعد د. ضياء عوضي الذهبية
            </h2>
          </div>
        </div>
      </div>

      {/* Accordion / Cards list */}
      <div className="space-y-4">
        {healthTipsList.map((tip) => {
          const isExpanded = expandedId === tip.id;
          const IconComponent = getIcon(tip.iconName);

          return (
            <div
              key={tip.id}
              className={`bg-white rounded-3xl border transition-all overflow-hidden ${
                isExpanded
                  ? "border-amber-400 shadow-md ring-1 ring-amber-400/30"
                  : "border-slate-200/90 hover:border-amber-300"
              }`}
            >
              {/* Card Header */}
              <div
                onClick={() => setExpandedId(isExpanded ? null : tip.id)}
                className="p-5 flex items-center justify-between cursor-pointer select-none bg-slate-50/50 hover:bg-amber-50/40 transition-colors"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0 shadow-2xs">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold text-amber-800 bg-amber-100/70 px-2 py-0.5 rounded-md inline-block mb-1">
                      {tip.category}
                    </span>
                    <h3 className="text-base font-bold text-slate-900">{tip.title}</h3>
                  </div>
                </div>

                <div className="p-2 rounded-xl text-slate-400 hover:text-slate-600">
                  {isExpanded ? <ChevronUp className="w-5 h-5 text-amber-600" /> : <ChevronDown className="w-5 h-5" />}
                </div>
              </div>

              {/* Card Expanded Content */}
              {isExpanded && (
                <div className="p-6 pt-2 border-t border-slate-100 space-y-4 text-slate-700 animate-in fade-in duration-200">
                  <p className="text-sm font-semibold text-slate-900 leading-relaxed bg-amber-50/60 p-3 rounded-2xl border border-amber-100 text-amber-950">
                    💡 {tip.summary}
                  </p>

                  <div className="space-y-2">
                    <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wide">الشرح الطبي والفطري</h4>
                    <p className="text-sm leading-relaxed text-slate-700">{tip.details}</p>
                  </div>

                  <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-2xl text-emerald-950 space-y-1">
                    <div className="flex items-center gap-1.5 text-emerald-800 text-xs font-bold">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span>النصيحة العملية المباشرة</span>
                    </div>
                    <p className="text-xs leading-relaxed font-bold text-emerald-900">
                      "{tip.drAdvice}"
                    </p>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
