import React from "react";
import { FoodItem } from "../types";
import { CheckCircle2, XCircle, AlertTriangle, ChevronLeft, Bookmark } from "lucide-react";

interface FoodCardProps {
  food: FoodItem;
  onSelect: (food: FoodItem) => void;
  isFavorite: boolean;
  onToggleFavorite: (e: React.MouseEvent, food: FoodItem) => void;
}

export const FoodCard: React.FC<FoodCardProps> = ({
  food,
  onSelect,
  isFavorite,
  onToggleFavorite,
}) => {
  const isTayyib = food.status === "TAYYIB";
  const isKhabith = food.status === "KHABITH";

  return (
    <div
      onClick={() => onSelect(food)}
      className={`group relative rounded-2xl p-4 cursor-pointer transition-all duration-200 border shadow-xs hover:shadow-md ${
        isTayyib
          ? "bg-gradient-to-br from-emerald-50/90 to-teal-50/50 border-emerald-200 hover:border-emerald-400 text-emerald-950"
          : isKhabith
          ? "bg-gradient-to-br from-rose-50/90 to-orange-50/50 border-rose-200 hover:border-rose-400 text-rose-950"
          : "bg-gradient-to-br from-amber-50/90 to-yellow-50/50 border-amber-200 hover:border-amber-400 text-amber-950"
      }`}
    >
      {/* Top Header: Badge & Favorite Button */}
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="flex items-center gap-1.5 flex-wrap">
          <span
            className={`inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full font-bold shadow-2xs ${
              isTayyib
                ? "bg-emerald-600 text-white"
                : isKhabith
                ? "bg-rose-600 text-white"
                : "bg-amber-600 text-white"
            }`}
          >
            {isTayyib && <CheckCircle2 className="w-3.5 h-3.5" />}
            {isKhabith && <XCircle className="w-3.5 h-3.5" />}
            {!isTayyib && !isKhabith && <AlertTriangle className="w-3.5 h-3.5" />}
            <span>
              {isTayyib ? "طيب ومسموح" : isKhabith ? "خبيث وممنوع" : "بشروط طهي"}
            </span>
          </span>
        </div>

        <button
          onClick={(e) => onToggleFavorite(e, food)}
          className={`p-1.5 rounded-xl transition-all ${
            isFavorite
              ? "bg-amber-400 text-emerald-950 shadow-xs"
              : "bg-white/80 hover:bg-white text-slate-400 hover:text-amber-500"
          }`}
          title={isFavorite ? "إزالة من المفضلة" : "إضافة للمفضلة"}
        >
          <Bookmark className={`w-4 h-4 ${isFavorite ? "fill-emerald-950" : ""}`} />
        </button>
      </div>

      {/* Food Title */}
      <h3 className="text-base font-bold tracking-tight mb-1 text-slate-900 group-hover:text-emerald-800 transition-colors">
        {food.name}
      </h3>

      {/* Short Reason */}
      <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed mb-3">
        {food.reason}
      </p>

      {/* Footer / Tayyib Alternative if Khabith */}
      {isKhabith && food.tayyibAlternative && (
        <div className="mt-2 pt-2 border-t border-rose-200/80 text-[11px] text-rose-800 font-medium flex items-start gap-1">
          <span className="font-bold text-emerald-700 shrink-0">البديل الطيب:</span>
          <span className="truncate">{food.tayyibAlternative}</span>
        </div>
      )}

      {/* Action Prompt */}
      <div className="mt-2 flex items-center justify-between text-[11px] text-slate-500 font-medium">
        <span>عرض النصيحة والمعلومات الغذائية</span>
        <ChevronLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform text-slate-400" />
      </div>
    </div>
  );
};
