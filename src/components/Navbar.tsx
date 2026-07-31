import React from "react";
import { Sparkles, Bookmark, Smartphone, Monitor } from "lucide-react";

interface NavbarProps {
  favoriteCount: number;
  onOpenFavorites: () => void;
  isMobileFrame: boolean;
  setIsMobileFrame: (val: boolean | ((prev: boolean) => boolean)) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  favoriteCount,
  onOpenFavorites,
  isMobileFrame,
  setIsMobileFrame,
  activeTab,
  setActiveTab,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-emerald-900/95 text-emerald-50 backdrop-blur-md border-b border-emerald-800 shadow-sm">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Brand Logo & Title */}
        <div 
          className="flex items-center gap-2.5 cursor-pointer select-none"
          onClick={() => setActiveTab("checker")}
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white shadow-md shadow-emerald-950/20">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-base sm:text-lg font-bold tracking-tight text-white flex items-center gap-1.5">
              <span>دليل الطيبات والخبيثات</span>
              <span className="text-xs bg-emerald-700/80 px-2 py-0.5 rounded-full font-normal border border-emerald-600 text-emerald-100 hidden sm:inline-block">
                د. ضياء عوضي
              </span>
            </h1>
            <p className="text-xs text-emerald-200/90 font-medium">
              نظام التغذية الفطرية والطب الوقائي
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          {/* Favorites counter button */}
          <button
            onClick={onOpenFavorites}
            className="relative p-2 rounded-xl bg-emerald-800/80 hover:bg-emerald-800 text-emerald-100 transition-colors flex items-center gap-1.5 text-xs font-semibold"
            title="المفضلة"
          >
            <Bookmark className="w-4 h-4 text-amber-400" />
            <span className="hidden sm:inline">المفضلة</span>
            {favoriteCount > 0 && (
              <span className="bg-amber-400 text-emerald-950 text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                {favoriteCount}
              </span>
            )}
          </button>

          {/* Device Frame View Toggle */}
          <button
            onClick={() => setIsMobileFrame((prev) => !prev)}
            className="hidden md:flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-xl bg-emerald-800/60 hover:bg-emerald-800 text-emerald-200 border border-emerald-700/60 transition-colors"
            title={isMobileFrame ? "عرض شاشة كاملة" : "عرض في إطار جوال"}
          >
            {isMobileFrame ? (
              <>
                <Monitor className="w-3.5 h-3.5 text-emerald-300" />
                <span>ملء الشاشة</span>
              </>
            ) : (
              <>
                <Smartphone className="w-3.5 h-3.5 text-emerald-300" />
                <span>شاشة جوال</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
