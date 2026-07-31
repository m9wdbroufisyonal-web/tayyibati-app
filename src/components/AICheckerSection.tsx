import React, { useState, useRef } from "react";
import { AICheckResult, FoodItem } from "../types";
import { Search, Camera, Sparkles, Loader2, CheckCircle2, XCircle, AlertTriangle, ArrowLeft, RefreshCw, Lightbulb } from "lucide-react";

interface AICheckerSectionProps {
  onSelectFood: (food: FoodItem) => void;
  allFoods: FoodItem[];
}

export const AICheckerSection: React.FC<AICheckerSectionProps> = ({
  onSelectFood,
  allFoods,
}) => {
  const [query, setQuery] = useState("");
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [aiResult, setAiResult] = useState<AICheckResult | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Filtered preset catalog foods
  const filteredPresetFoods = query.trim()
    ? allFoods.filter((f) =>
        f.name.toLowerCase().includes(query.trim().toLowerCase()) ||
        f.reason.toLowerCase().includes(query.trim().toLowerCase())
      )
    : [];

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      setError("حجم الصورة كبير جداً، يرجى اختيار صورة أقل من 5 ميجابايت.");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result as string);
      setError(null);
    };
    reader.readAsDataURL(file);
  };

  const handleCheckFood = async (inputQuery?: string) => {
    const textToSearch = inputQuery || query;
    if (!textToSearch.trim() && !imagePreview) {
      setError("يرجى كتابة اسم طعام أو رفع صورة لفحصها.");
      return;
    }

    setLoading(true);
    setError(null);
    setAiResult(null);

    try {
      const response = await fetch("/api/gemini/check-food", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          foodQuery: textToSearch,
          imageBase64: imagePreview,
        }),
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || "فشل الاتصال بخدمة الذكاء الاصطناعي.");
      }

      const data: AICheckResult = await response.json();
      setAiResult(data);
    } catch (err: any) {
      console.error(err);
      setError(err?.message || "حدث خطأ غير متوقع أثناء فحص الطعام.");
    } finally {
      setLoading(false);
    }
  };

  const sampleQuickQueries = [
    "وجبة اندومي بالبهارات",
    "ملوخية بشوربة البط والسمن البلدي",
    "بيتزا بالسوسيس والجبن المثلثات",
    "كيكة بياض بيض وسكر أبيض",
    "طبق سمك مشوي مع رز أبيض بالزبده",
  ];

  return (
    <div className="space-y-6">
      {/* Top Banner Header */}
      <div className="bg-gradient-to-br from-emerald-900 via-emerald-800 to-teal-900 text-white rounded-3xl p-6 shadow-md relative overflow-hidden">
        <div className="absolute top-0 right-0 -mt-6 -mr-6 w-32 h-32 rounded-full bg-emerald-500/10 blur-2xl" />
        <div className="relative z-10 space-y-2">
          <div className="inline-flex items-center gap-1.5 bg-emerald-700/60 border border-emerald-600/60 text-emerald-200 px-3 py-1 rounded-full text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>فاحص الأطعمة بالذكاء الاصطناعي</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
            هل هذا الطعام من الطيبات أم الخبيثات؟
          </h2>
          <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed max-w-xl">
            اكتب اسم أي وجبة، أو ارفع صورة لمكونات منتج، ليحللها لك الذكاء الاصطناعي بدقة تامة وفقاً لدستور الدكتور ضياء عوضي للتغذية الفطرية.
          </p>
        </div>
      </div>

      {/* Input Form & Image Attachment */}
      <div className="bg-white p-5 rounded-3xl shadow-sm border border-slate-200/80 space-y-4">
        <div className="relative">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleCheckFood()}
            placeholder="اكتب اسم أي طعام أو وجبة (مثال: كفتة داوود باشا بالسمن البلدي)..."
            className="w-full pr-11 pl-24 py-3.5 rounded-2xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 text-sm font-medium text-slate-900 transition-all placeholder:text-slate-400"
          />
          <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />

          <div className="absolute left-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleImageUpload}
              accept="image/*"
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className={`p-2 rounded-xl text-xs font-semibold transition-all ${
                imagePreview
                  ? "bg-emerald-100 text-emerald-800 border border-emerald-300"
                  : "bg-slate-200/70 hover:bg-slate-200 text-slate-600"
              }`}
              title="ارفع صورة الطعام أو ملصق المكونات"
            >
              <Camera className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Image Preview Tag */}
        {imagePreview && (
          <div className="flex items-center justify-between bg-emerald-50 p-2.5 rounded-2xl border border-emerald-200">
            <div className="flex items-center gap-3">
              <img
                src={imagePreview}
                alt="المرفق"
                className="w-12 h-12 object-cover rounded-xl border border-emerald-300"
              />
              <div>
                <span className="text-xs font-bold text-emerald-900 block">تم اختيار صورة للفحص</span>
                <span className="text-[11px] text-emerald-700">سيتم تحليلها بالذكاء الاصطناعي</span>
              </div>
            </div>
            <button
              onClick={() => setImagePreview(null)}
              className="text-xs text-rose-600 hover:text-rose-800 font-bold px-2 py-1"
            >
              حذف
            </button>
          </div>
        )}

        {/* Search Action Button */}
        <button
          onClick={() => handleCheckFood()}
          disabled={loading}
          className="w-full py-3.5 px-6 rounded-2xl bg-emerald-700 hover:bg-emerald-800 active:bg-emerald-900 text-white font-bold text-sm shadow-sm hover:shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin text-emerald-200" />
              <span>جاري تحليل الطعام بقواعد د. ضياء عوضي...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5 text-amber-300" />
              <span>فحص الطعام والتقييم الآن</span>
            </>
          )}
        </button>

        {/* Preset quick buttons */}
        <div className="space-y-2 pt-2 border-t border-slate-100">
          <span className="text-xs text-slate-500 font-semibold block">أطعمة شائعة للتجربة السريعة:</span>
          <div className="flex flex-wrap gap-1.5">
            {sampleQuickQueries.map((q, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setQuery(q);
                  handleCheckFood(q);
                }}
                className="text-xs bg-slate-100 hover:bg-emerald-50 hover:text-emerald-800 text-slate-700 px-3 py-1.5 rounded-xl border border-slate-200/80 transition-colors font-medium cursor-pointer"
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Error Display */}
      {error && (
        <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-900 text-xs font-semibold flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* AI Result Card */}
      {aiResult && (
        <div className="bg-white rounded-3xl shadow-lg border border-slate-200/90 overflow-hidden animate-in fade-in slide-in-from-bottom-2 duration-300">
          <div
            className={`p-5 text-white flex items-center justify-between ${
              aiResult.status === "TAYYIB"
                ? "bg-gradient-to-r from-emerald-600 to-teal-700"
                : aiResult.status === "KHABITH"
                ? "bg-gradient-to-r from-rose-600 to-rose-800"
                : "bg-gradient-to-r from-amber-600 to-yellow-700"
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-2xl bg-white/20 backdrop-blur-md">
                {aiResult.status === "TAYYIB" && <CheckCircle2 className="w-7 h-7 text-white" />}
                {aiResult.status === "KHABITH" && <XCircle className="w-7 h-7 text-white" />}
                {aiResult.status === "MODERATE" && <AlertTriangle className="w-7 h-7 text-white" />}
              </div>
              <div>
                <span className="text-xs uppercase tracking-wider font-bold opacity-90 block">
                  {aiResult.status === "TAYYIB"
                    ? "طعام طيب مسموح 100%"
                    : aiResult.status === "KHABITH"
                    ? "طعام خبيث ممنوع"
                    : "يحتاج لشروط طهي وتجهيز خاص"}
                </span>
                <h3 className="text-xl font-bold">{aiResult.foodName}</h3>
              </div>
            </div>

            <button
              onClick={() => setAiResult(null)}
              className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-medium flex items-center gap-1"
            >
              <RefreshCw className="w-4 h-4" />
              <span>فحص طعام آخر</span>
            </button>
          </div>

          <div className="p-6 space-y-5">
            {/* Quick Summary */}
            <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200/80 font-semibold text-sm text-slate-800">
              {aiResult.summary}
            </div>

            {/* Detailed Explanation */}
            <div className="space-y-1.5">
              <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wide">
                التمرير والتوضيح حسب الدكتور ضياء عوضي
              </h4>
              <p className="text-sm leading-relaxed text-slate-700 font-medium">
                {aiResult.explanation}
              </p>
            </div>

            {/* Healthy Tayyib Alternative */}
            {aiResult.tayyibAlternative && (
              <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-2xl text-emerald-950 space-y-1">
                <span className="text-xs font-bold text-emerald-800 uppercase tracking-wide flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  البديل الطيب المقترح
                </span>
                <p className="text-sm font-bold text-emerald-900">
                  {aiResult.tayyibAlternative}
                </p>
              </div>
            )}

            {/* Nutritional Highlights */}
            {aiResult.nutritionalHighlights && aiResult.nutritionalHighlights.length > 0 && (
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wide">
                  أهم الملاحظات الغذائية والصحية
                </h4>
                <div className="space-y-1.5">
                  {aiResult.nutritionalHighlights.map((hl, i) => (
                    <div
                      key={i}
                      className="text-xs font-medium text-slate-800 bg-slate-100/80 px-3 py-2 rounded-xl flex items-center gap-2"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0" />
                      <span>{hl}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Dr. Diaa Tips */}
            {aiResult.drTips && (
              <div className="bg-amber-50 border border-amber-200 p-4 rounded-2xl text-amber-950 space-y-1">
                <div className="flex items-center gap-1.5 text-amber-800 text-xs font-bold">
                  <Lightbulb className="w-4 h-4 text-amber-600" />
                  <span>نصيحة د. ضياء عوضي الخاصة</span>
                </div>
                <p className="text-xs leading-relaxed font-medium text-amber-900">
                  "{aiResult.drTips}"
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Matching Catalog Foods if query typed */}
      {query.trim() && filteredPresetFoods.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-sm font-bold text-slate-800 flex items-center justify-between">
            <span>أطعمة تطابق بحثك من الدليل الأساسي ({filteredPresetFoods.length})</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {filteredPresetFoods.map((f) => (
              <div
                key={f.id}
                onClick={() => onSelectFood(f)}
                className="bg-white p-3.5 rounded-2xl border border-slate-200/80 hover:border-emerald-400 cursor-pointer transition-all flex items-center justify-between"
              >
                <div>
                  <h4 className="text-sm font-bold text-slate-900">{f.name}</h4>
                  <span
                    className={`text-[11px] font-bold ${
                      f.status === "TAYYIB"
                        ? "text-emerald-700"
                        : f.status === "KHABITH"
                        ? "text-rose-700"
                        : "text-amber-700"
                    }`}
                  >
                    {f.status === "TAYYIB"
                      ? "طيب ومسموح"
                      : f.status === "KHABITH"
                      ? "خبيث وممنوع"
                      : "بشروط طهي"}
                  </span>
                </div>
                <ArrowLeft className="w-4 h-4 text-slate-400" />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
