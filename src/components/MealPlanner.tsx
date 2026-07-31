import React, { useState } from "react";
import { sampleMealPlans } from "../data/sampleMeals";
import { MealPlanItem, FoodItem } from "../types";
import { Calendar, Plus, CheckCircle2, Trash2, Award, Sparkles, Utensils } from "lucide-react";

interface MealPlannerProps {
  customMeals: MealPlanItem[];
  setCustomMeals: React.Dispatch<React.SetStateAction<MealPlanItem[]>>;
  onOpenFoodModal?: (food: FoodItem) => void;
}

export const MealPlanner: React.FC<MealPlannerProps> = ({
  customMeals,
  setCustomMeals,
}) => {
  const [activeTab, setActiveTab] = useState<"all" | "breakfast" | "lunch" | "dinner" | "snack">("all");
  const [selectedSample, setSelectedSample] = useState<string>("");

  const handleAddSample = (sample: MealPlanItem) => {
    const newItem: MealPlanItem = {
      ...sample,
      id: "user-" + Date.now() + "-" + Math.random().toString(36).substr(2, 4),
    };
    setCustomMeals((prev) => [...prev, newItem]);
  };

  const handleRemoveMeal = (id: string) => {
    setCustomMeals((prev) => prev.filter((m) => m.id !== id));
  };

  const filteredMeals = customMeals.filter(
    (m) => activeTab === "all" || m.mealType === activeTab
  );

  const totalTayyibScore = customMeals.length > 0 ? 100 : 0;

  return (
    <div className="space-y-6">
      {/* Top Banner & Daily Tayyib Score Gauge */}
      <div className="bg-gradient-to-br from-teal-900 via-emerald-800 to-emerald-950 text-white rounded-3xl p-6 shadow-md relative overflow-hidden">
        <div className="flex items-center justify-between relative z-10 flex-wrap gap-4">
          <div className="space-y-1">
            <span className="text-xs uppercase tracking-wider font-bold text-teal-200 block">
              متابعة التغذية الفطرية اليومية
            </span>
            <h2 className="text-2xl font-bold tracking-tight">جدولي اليومي للطيبات</h2>
            <p className="text-xs text-emerald-100/90 max-w-sm">
              خطط لوجباتك اليومية من الأطعمة الطيبات المسموحة لراحة جهازك الهضمي والقولون.
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 text-center flex flex-col items-center justify-center min-w-[120px]">
            <Award className="w-7 h-7 text-amber-300 mb-1" />
            <span className="text-[11px] text-teal-200 font-semibold">مؤشر الطيبات</span>
            <span className="text-2xl font-black text-amber-300">
              {customMeals.length > 0 ? "100%" : "0%"}
            </span>
          </div>
        </div>
      </div>

      {/* Add Preset Meal Template Section */}
      <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs space-y-3">
        <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-emerald-600" />
          <span>إضافة وجبة طيبة جاهزة لجدولك:</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {sampleMealPlans.map((sample) => (
            <div
              key={sample.id}
              className="bg-emerald-50/60 p-3.5 rounded-2xl border border-emerald-200/80 flex items-center justify-between gap-2"
            >
              <div>
                <span className="text-[10px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-md">
                  {sample.mealType === "breakfast"
                    ? "إفطار"
                    : sample.mealType === "lunch"
                    ? "غداء"
                    : sample.mealType === "dinner"
                    ? "عشاء"
                    : "تصبيرة"}
                </span>
                <h4 className="text-xs font-bold text-slate-900 mt-1">{sample.title}</h4>
              </div>

              <button
                onClick={() => handleAddSample(sample)}
                className="p-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1 shadow-2xs transition-all cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>إضافة</span>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Meals Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {[
          { id: "all", label: "كل الوجبات" },
          { id: "breakfast", label: "الإفطار" },
          { id: "lunch", label: "الغداء" },
          { id: "dinner", label: "العشاء" },
          { id: "snack", label: "التصبيرات" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
              activeTab === tab.id
                ? "bg-emerald-800 text-white shadow-xs"
                : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Logged Meals Grid */}
      {filteredMeals.length > 0 ? (
        <div className="space-y-3">
          {filteredMeals.map((meal) => (
            <div
              key={meal.id}
              className="bg-white p-4 rounded-3xl border border-slate-200 shadow-xs flex items-start justify-between gap-3"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-md">
                    {meal.mealType === "breakfast"
                      ? "إفطار"
                      : meal.mealType === "lunch"
                      ? "غداء"
                      : meal.mealType === "dinner"
                      ? "عشاء"
                      : "تصبيرة"}
                  </span>
                  <span className="text-xs text-emerald-700 font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>وجبة طيبة 100%</span>
                  </span>
                </div>
                <h4 className="text-sm font-bold text-slate-900">{meal.title}</h4>
                <p className="text-xs text-slate-600">{meal.description}</p>
                <div className="pt-2 flex flex-wrap gap-1">
                  {meal.ingredients.map((ing, i) => (
                    <span
                      key={i}
                      className="text-[10px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md border border-slate-200"
                    >
                      {ing}
                    </span>
                  ))}
                </div>
              </div>

              <button
                onClick={() => handleRemoveMeal(meal.id)}
                className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                title="حذف الوجبة"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-10 bg-white rounded-3xl border border-slate-200 p-6 space-y-2">
          <Utensils className="w-10 h-10 text-slate-300 mx-auto" />
          <h3 className="text-base font-bold text-slate-800">لا توجد وجبات مسجلة في هذا القسم اليوم</h3>
          <p className="text-xs text-slate-500">اختر وجبة طيبة جاهزة من الأيقونات أعلاه أو ابحث في الفاحص لإضافتها.</p>
        </div>
      )}
    </div>
  );
};
