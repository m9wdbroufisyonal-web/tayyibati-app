import React, { useState } from "react";
import { FoodCategory, FoodItem, FoodStatus } from "../types";
import { FoodCard } from "./FoodCard";
import { Search, Filter, CheckCircle2, XCircle, AlertCircle } from "lucide-react";

interface FoodsListViewProps {
  mode: "tayyibat" | "khabaith";
  foods: FoodItem[];
  categories: FoodCategory[];
  onSelectFood: (food: FoodItem) => void;
  favorites: string[];
  onToggleFavorite: (e: React.MouseEvent, food: FoodItem) => void;
}

export const FoodsListView: React.FC<FoodsListViewProps> = ({
  mode,
  foods,
  categories,
  onSelectFood,
  favorites,
  onToggleFavorite,
}) => {
  const [selectedCat, setSelectedCat] = useState<string>("all");
  const [searchTerm, setSearchTerm] = useState<string>("");

  const targetStatus: FoodStatus = mode === "tayyibat" ? "TAYYIB" : "KHABITH";

  const targetFoods = foods.filter((f) => {
    const matchesStatus =
      mode === "tayyibat"
        ? f.status === "TAYYIB" || f.status === "MODERATE"
        : f.status === "KHABITH";

    const matchesCategory = selectedCat === "all" || f.category === selectedCat;

    const matchesSearch =
      f.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.reason.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesStatus && matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* View Header */}
      <div
        className={`p-6 rounded-3xl text-white shadow-md relative overflow-hidden ${
          mode === "tayyibat"
            ? "bg-gradient-to-br from-emerald-800 via-teal-800 to-emerald-900"
            : "bg-gradient-to-br from-rose-900 via-rose-800 to-orange-950"
        }`}
      >
        <div className="flex items-center gap-3 relative z-10">
          <div className="p-3 rounded-2xl bg-white/10 backdrop-blur-md">
            {mode === "tayyibat" ? (
              <CheckCircle2 className="w-8 h-8 text-emerald-300" />
            ) : (
              <XCircle className="w-8 h-8 text-rose-300" />
            )}
          </div>
          <div>
            <h2 className="text-2xl font-bold tracking-tight">
              {mode === "tayyibat" ? "قائمة الطيبات (المسموحات)" : "قائمة الخبيثات (الممنوعات)"}
            </h2>
            <p className="text-xs sm:text-sm text-white/90 leading-relaxed mt-0.5">
              {mode === "tayyibat"
                ? "الأطعمة والدهون والبروتينات الفطرية المغذية لجدار القولون والصحة الفطرية"
                : "الأطعمة المصنعة والزيوت المكررة والسكر الأبيض المؤدية للالتهابات وعسر الهضم"}
            </p>
          </div>
        </div>
      </div>

      {/* Filter Bar & Search */}
      <div className="space-y-3">
        {/* Search Field */}
        <div className="relative">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={
              mode === "tayyibat"
                ? "ابحث في الطيبات المسموحة (مثال: سمن، سمك، قمح)..."
                : "ابحث في الخبيثات الممنوعة (مثال: زيوت، سكر، فينيل)..."
            }
            className="w-full pr-10 pl-4 py-3 rounded-2xl bg-white border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 text-sm font-medium text-slate-900 transition-all placeholder:text-slate-400"
          />
          <Search className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        </div>

        {/* Categories Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none">
          <button
            onClick={() => setSelectedCat("all")}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
              selectedCat === "all"
                ? mode === "tayyibat"
                  ? "bg-emerald-700 text-white shadow-xs"
                  : "bg-rose-700 text-white shadow-xs"
                : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
            }`}
          >
            الكل ({foods.filter((f) => (mode === "tayyibat" ? f.status !== "KHABITH" : f.status === "KHABITH")).length})
          </button>
          {categories.map((cat) => {
            const count = foods.filter(
              (f) =>
                (mode === "tayyibat" ? f.status !== "KHABITH" : f.status === "KHABITH") &&
                f.category === cat.id
            ).length;

            if (count === 0) return null;

            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCat(cat.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                  selectedCat === cat.id
                    ? mode === "tayyibat"
                      ? "bg-emerald-700 text-white shadow-xs"
                      : "bg-rose-700 text-white shadow-xs"
                    : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
                }`}
              >
                {cat.name} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Foods Grid */}
      {targetFoods.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {targetFoods.map((food) => (
            <FoodCard
              key={food.id}
              food={food}
              onSelect={onSelectFood}
              isFavorite={favorites.includes(food.id)}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-white rounded-3xl border border-slate-200 p-6 space-y-2">
          <AlertCircle className="w-10 h-10 text-slate-400 mx-auto" />
          <h3 className="text-base font-bold text-slate-800">لم نجد أطعمة تطابق هذا البحث</h3>
          <p className="text-xs text-slate-500">جرب تغيير الكلمة المفتاحية أو اختر تصنيفاً آخر.</p>
        </div>
      )}
    </div>
  );
};
