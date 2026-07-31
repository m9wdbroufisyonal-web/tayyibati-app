import React from "react";
import { FoodItem } from "../types";
import { X, Bookmark, ArrowLeft, Trash2 } from "lucide-react";

interface FavoritesModalProps {
  isOpen: boolean;
  onClose: () => void;
  favorites: string[];
  allFoods: FoodItem[];
  onSelectFood: (food: FoodItem) => void;
  onRemoveFavorite: (foodId: string) => void;
}

export const FavoritesModal: React.FC<FavoritesModalProps> = ({
  isOpen,
  onClose,
  favorites,
  allFoods,
  onSelectFood,
  onRemoveFavorite,
}) => {
  if (!isOpen) return null;

  const favFoods = allFoods.filter((f) => favorites.includes(f.id));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100 flex flex-col max-h-[85vh]">
        {/* Modal Header */}
        <div className="bg-emerald-900 text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bookmark className="w-5 h-5 text-amber-400 fill-amber-400" />
            <h2 className="text-base font-bold">أطعمتك المفضلة ({favFoods.length})</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal List */}
        <div className="p-4 overflow-y-auto flex-1 space-y-2">
          {favFoods.length > 0 ? (
            favFoods.map((food) => (
              <div
                key={food.id}
                className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200/80 flex items-center justify-between gap-3 hover:bg-emerald-50/50 transition-colors"
              >
                <div
                  onClick={() => {
                    onSelectFood(food);
                    onClose();
                  }}
                  className="cursor-pointer flex-1"
                >
                  <h3 className="text-sm font-bold text-slate-900">{food.name}</h3>
                  <span
                    className={`text-[11px] font-bold ${
                      food.status === "TAYYIB"
                        ? "text-emerald-700"
                        : food.status === "KHABITH"
                        ? "text-rose-700"
                        : "text-amber-700"
                    }`}
                  >
                    {food.status === "TAYYIB"
                      ? "طيب ومسموح"
                      : food.status === "KHABITH"
                      ? "خبيث وممنوع"
                      : "بشروط طهي"}
                  </span>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => onRemoveFavorite(food.id)}
                    className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-100/60 transition-colors"
                    title="حذف من المفضلة"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => {
                      onSelectFood(food);
                      onClose();
                    }}
                    className="p-2 rounded-xl text-slate-400 hover:text-emerald-700 transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-10 space-y-2 text-slate-500">
              <Bookmark className="w-8 h-8 mx-auto text-slate-300" />
              <p className="text-sm font-semibold text-slate-700">لم تقم بإضافة أطعمة للمفضلة بعد</p>
              <p className="text-xs">اضغط على أيقونة الإشارة المرجعية لأي طعام لحفظه هنا.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
