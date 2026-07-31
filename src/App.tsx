import React, { useState, useEffect } from "react";
import { foodsList, categories } from "./data/foodsData";
import { sampleMealPlans } from "./data/sampleMeals";
import { FoodItem, MealPlanItem } from "./types";
import { Navbar } from "./components/Navbar";
import { BottomNav } from "./components/BottomNav";
import { AICheckerSection } from "./components/AICheckerSection";
import { FoodsListView } from "./components/FoodsListView";
import { HealthTipsSection } from "./components/HealthTipsSection";
import { MealPlanner } from "./components/MealPlanner";
import { AIDoctorBot } from "./components/AIDoctorBot";
import { FoodDetailModal } from "./components/FoodDetailModal";
import { FavoritesModal } from "./components/FavoritesModal";
import { Sparkles, ShieldCheck, HeartPulse } from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("checker");
  const [selectedFood, setSelectedFood] = useState<FoodItem | null>(null);
  const [isMobileFrame, setIsMobileFrame] = useState<boolean>(true);
  const [isFavoritesOpen, setIsFavoritesOpen] = useState<boolean>(false);

  // Favorites state persisted in localStorage
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem("tayyibat_favorites");
      return saved ? JSON.parse(saved) : ["baladi-bread", "samna-baladi", "seafood-fish"];
    } catch {
      return ["baladi-bread", "samna-baladi", "seafood-fish"];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("tayyibat_favorites", JSON.stringify(favorites));
    } catch (e) {
      console.error(e);
    }
  }, [favorites]);

  // Daily custom meal plan items persisted in localStorage
  const [customMeals, setCustomMeals] = useState<MealPlanItem[]>(() => {
    try {
      const saved = localStorage.getItem("tayyibat_daily_meals");
      return saved ? JSON.parse(saved) : sampleMealPlans.slice(0, 2);
    } catch {
      return sampleMealPlans.slice(0, 2);
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("tayyibat_daily_meals", JSON.stringify(customMeals));
    } catch (e) {
      console.error(e);
    }
  }, [customMeals]);

  const handleToggleFavorite = (e?: React.MouseEvent, food?: FoodItem) => {
    if (e) e.stopPropagation();
    if (!food) return;

    setFavorites((prev) =>
      prev.includes(food.id) ? prev.filter((id) => id !== food.id) : [...prev, food.id]
    );
  };

  const handleRemoveFavorite = (foodId: string) => {
    setFavorites((prev) => prev.filter((id) => id !== foodId));
  };

  const handleAddToMealPlanner = (food: FoodItem) => {
    const newMeal: MealPlanItem = {
      id: "user-" + Date.now(),
      mealType: "lunch",
      title: food.name,
      description: food.reason,
      ingredients: [food.name, "مكونات فطرية طبيعية 100%"],
      tayyibScore: 100,
    };
    setCustomMeals((prev) => [...prev, newMeal]);
    setActiveTab("planner");
  };

  return (
    <div dir="rtl" className="min-h-screen bg-slate-900 text-slate-800 font-sans antialiased flex flex-col items-center justify-start p-0 sm:p-4">
      {/* Container wrapper: Switch between realistic Mobile Device Frame and Full Fluid Layout */}
      <div
        className={`w-full bg-slate-50 transition-all duration-300 flex flex-col min-h-screen ${
          isMobileFrame
            ? "max-w-md sm:rounded-[40px] sm:shadow-2xl sm:border-[8px] sm:border-slate-800 sm:my-4 sm:min-h-[840px] sm:max-h-[920px] overflow-hidden relative"
            : "max-w-4xl min-h-screen shadow-xl"
        }`}
      >
        {/* Mobile Mock Speaker Notch (when in mobile frame on desktop) */}
        {isMobileFrame && (
          <div className="hidden sm:flex justify-center items-center py-1.5 bg-slate-900 text-slate-400 text-[10px] font-mono tracking-widest gap-2 select-none border-b border-slate-800">
            <span className="w-12 h-1 bg-slate-700 rounded-full" />
          </div>
        )}

        {/* Navigation Bar */}
        <Navbar
          favoriteCount={favorites.length}
          onOpenFavorites={() => setIsFavoritesOpen(true)}
          isMobileFrame={isMobileFrame}
          setIsMobileFrame={setIsMobileFrame}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />

        {/* Main Tab Content */}
        <main className="flex-1 p-4 sm:p-5 pb-24 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-300">
          {activeTab === "checker" && (
            <AICheckerSection
              onSelectFood={(f) => setSelectedFood(f)}
              allFoods={foodsList}
            />
          )}

          {activeTab === "tayyibat" && (
            <FoodsListView
              mode="tayyibat"
              foods={foodsList}
              categories={categories}
              onSelectFood={(f) => setSelectedFood(f)}
              favorites={favorites}
              onToggleFavorite={handleToggleFavorite}
            />
          )}

          {activeTab === "khabaith" && (
            <FoodsListView
              mode="khabaith"
              foods={foodsList}
              categories={categories}
              onSelectFood={(f) => setSelectedFood(f)}
              favorites={favorites}
              onToggleFavorite={handleToggleFavorite}
            />
          )}

          {activeTab === "tips" && <HealthTipsSection />}

          {activeTab === "planner" && (
            <MealPlanner
              customMeals={customMeals}
              setCustomMeals={setCustomMeals}
              onOpenFoodModal={(f) => setSelectedFood(f)}
            />
          )}

          {activeTab === "ai-bot" && <AIDoctorBot />}
        </main>

        {/* Bottom Tab Bar */}
        <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
      </div>

      {/* Food Detail Modal */}
      <FoodDetailModal
        food={selectedFood}
        onClose={() => setSelectedFood(null)}
        isFavorite={selectedFood ? favorites.includes(selectedFood.id) : false}
        onToggleFavorite={(f) => handleToggleFavorite(undefined, f)}
        onAddToMealPlanner={handleAddToMealPlanner}
      />

      {/* Favorites Modal */}
      <FavoritesModal
        isOpen={isFavoritesOpen}
        onClose={() => setIsFavoritesOpen(false)}
        favorites={favorites}
        allFoods={foodsList}
        onSelectFood={(f) => setSelectedFood(f)}
        onRemoveFavorite={handleRemoveFavorite}
      />
    </div>
  );
}
