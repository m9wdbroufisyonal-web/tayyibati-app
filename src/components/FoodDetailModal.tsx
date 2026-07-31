import React from "react";
import { FoodItem } from "../types";
import { X, CheckCircle2, XCircle, AlertTriangle, Bookmark, PlusCircle, Lightbulb, Activity } from "lucide-react";

interface FoodDetailModalProps {
  food: FoodItem | null;
  onClose: () => void;
  isFavorite: boolean;
  onToggleFavorite: (food: FoodItem) => void;
  onAddToMealPlanner?: (food: FoodItem) => void;
}

export const FoodDetailModal: React.FC<FoodDetailModalProps> = ({
  food,
  onClose,
  isFavorite,
  onToggleFavorite,
  onAddToMealPlanner,
}) => {
  if (!food) return null;

  const isTayyib = food.status === "TAYYIB";
  const isKhabith = food.status === "KHABITH";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100 flex flex-col max-h-[90vh]">
        {/* Header Banner */}
        <div
          className={`px-6 py-5 text-white flex items-center justify-between relative ${
            isTayyib
              ? "bg-gradient-to-r from-emerald-600 to-teal-700"
              : isKhabith
              ? "bg-gradient-to-r from-rose-600 to-rose-800"
              : "bg-gradient-to-r from-amber-600 to-yellow-700"
          }`}
        >
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-white/20 backdrop-blur-md">
              {isTayyib && <CheckCircle2 className="w-7 h-7" />}
              {isKhabith && <XCircle className="w-7 h-7" />}
              {!isTayyib && !isKhabith && <AlertTriangle className="w-7 h-7" />}
            </div>
            <div>
              <span className="text-xs uppercase tracking-wider font-bold opacity-90">
                {isTayyib ? "طعام طيب مسموح" : isKhabith ? "طعام خبيث ممنوع" : "طعام بشروط خاصة"}
              </span>
              <h2 className="text-xl font-bold leading-tight">{food.name}</h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Modal Content */}
        <div className="p-6 overflow-y-auto space-y-5 text-slate-800">
          {/* Explanation Section */}
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-2">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wide flex items-center gap-1.5">
              <Activity className="w-4 h-4 text-emerald-600" />
              سبب التصنيف في نظام د. ضياء عوضي
            </h3>
            <p className="text-sm leading-relaxed text-slate-700 font-medium">
              {food.reason}
            </p>
          </div>

          {/* Tayyib Alternative if Khabith */}
          {isKhabith && food.tayyibAlternative && (
            <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-2xl text-emerald-950 space-y-1">
              <span className="text-xs font-bold text-emerald-800 uppercase tracking-wide flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                البديل الطيب المسموح
              </span>
              <p className="text-sm font-bold text-emerald-900">
                {food.tayyibAlternative}
              </p>
            </div>
          )}

          {/* Nutritional Highlights */}
          {food.nutritionalInfo && (
            <div className="space-y-2">
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wide">
                المعلومات والتأثير التغذوي
              </h3>
              {food.nutritionalInfo.benefits.length > 0 && (
                <div className="space-y-1.5">
                  {food.nutritionalInfo.benefits.map((b, idx) => (
                    <div
                      key={idx}
                      className="text-xs font-medium text-emerald-800 bg-emerald-50/70 border border-emerald-100 px-3 py-1.5 rounded-xl flex items-center gap-2"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              )}

              {food.nutritionalInfo.warnings && food.nutritionalInfo.warnings.length > 0 && (
                <div className="space-y-1.5 mt-2">
                  {food.nutritionalInfo.warnings.map((w, idx) => (
                    <div
                      key={idx}
                      className="text-xs font-medium text-rose-800 bg-rose-50/70 border border-rose-100 px-3 py-1.5 rounded-xl flex items-center gap-2"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0" />
                      <span>{w}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Dr. Diaa's Special Tip */}
          {food.drTips && (
            <div className="bg-amber-50/80 border border-amber-200 p-4 rounded-2xl text-amber-950 space-y-1">
              <div className="flex items-center gap-1.5 text-amber-800 text-xs font-bold">
                <Lightbulb className="w-4 h-4 text-amber-600" />
                <span>نصيحة د. ضياء عوضي الذهبية</span>
              </div>
              <p className="text-xs leading-relaxed font-medium text-amber-900">
                "{food.drTips}"
              </p>
            </div>
          )}
        </div>

        {/* Modal Footer Actions */}
        <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-3">
          <button
            onClick={() => onToggleFavorite(food)}
            className={`flex-1 py-2.5 px-4 rounded-2xl text-xs font-bold flex items-center justify-center gap-2 transition-all ${
              isFavorite
                ? "bg-amber-400 text-emerald-950 shadow-xs"
                : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-100"
            }`}
          >
            <Bookmark className={`w-4 h-4 ${isFavorite ? "fill-emerald-950" : ""}`} />
            <span>{isFavorite ? "في المفضلة" : "حفظ في المفضلة"}</span>
          </button>

          {isTayyib && onAddToMealPlanner && (
            <button
              onClick={() => {
                onAddToMealPlanner(food);
                onClose();
              }}
              className="flex-1 py-2.5 px-4 rounded-2xl text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs flex items-center justify-center gap-2 transition-all"
            >
              <PlusCircle className="w-4 h-4" />
              <span>إضافة لجدول اليوم</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
