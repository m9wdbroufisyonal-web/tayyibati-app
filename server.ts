import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Lazy Gemini client getter
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("مفتاح GEMINI_API_KEY غير متوفر في البيئة.");
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

// Health check endpoint
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", app: "Tayyibat & Khabaith - Dr. Diaa Al-Awadi" });
});

// AI Food Checker Endpoint according to Dr. Diaa Al-Awadi's protocol
app.post("/api/gemini/check-food", async (req, res) => {
  try {
    const { foodQuery, imageBase64 } = req.body;

    if (!foodQuery && !imageBase64) {
      return res.status(400).json({ error: "يرجى تقديم اسم طعام أو صورة لفحصها." });
    }

    const ai = getGeminiClient();

    const systemInstruction = `
أنت خبير متقدم في نظام "الطيبات" للدكتور ضياء العوضي (د. ضياء عوضي).
مهمتك تحليل الطعام أو الوجبة أو المكونات المحددة في الطلب وتقييمها بدقة طبقاً لقواعد ودستور نظام الدكتور ضياء العوضي:

1. **الطيبات (مسموح ومستحب)**:
   - القمح البلدي الكامل بالردة والأخباز البلدية، الشعير، الأرز البلدي، الذرة الطبيعية.
   - الدهون الطبيعية النقية: السمن البلدي/الفلاحي، الزبدة الطبيعية، زيت الزيتون البكر المكبوس على البارد، شحم ولية الحيوانات.
   - الأسماك والماكولات البحرية (ممتازة وسهلة الهضم)، طيور الماء والبلدية (بط، وز، حمام)، الخراف والماعز والأنعام، البيض البلدي.
   - العسل النحل الصافي، عصير القصب الطبيعي، التمر، الفواكه الطبيعية (التين، الزيتون، العنب، الرمان، الموز، التفاح، البطيخ).
   - الألبان الرايبة الطبيعية والجبن القريش والجبن الأبيض الطبيعي 100% بدون زيوت نباتية.
   - الباذنجان المطهو، الكوسة، الجزر، البصل والثوم المطهو.
   - الماء والينسون والنعناع والكركديه والشاي الأخضر.

2. **الخبيثات (ممنوع ومضر)**:
   - الزيوت النباتية والتجارية (عباد الشمس، الذرة، بذرة القطن، الصويا، النخيل)، السمن الصناعي والمهدرج.
   - السكر الأبيض المكرر والمشروبات الغازية والعصائر المعلبة والمصنعة.
   - الألبان البقرية المعلبة والمبسترة ذات الإضافات والزيوت النباتية، والجبن المثلثات والمصنعة.
   - الدقيق الأبيض المكرر، الخبز الفينو والأفرنجي، والخبز المصنوع من قمح قزم مهجن مرتفع الجلوتين.
   - الطماطم والبطاطس والفلفل الرومي النيئة بكثرة (بسبب السولانين، إلا إذا كانت مطهوة ومقشرة ومصفاة بحذر)، المقليات الشارعية والوجبات السريعة.
   - اللحوم المصنعة (سوسيس، لانشون، باسترمة، بلوبيف) والمواد الحافظة والمعززات الصناعية (MSG).

يرجى إرجاع الإجابة بتنسيق JSON حصراً بالكائنات التالية:
- status: "TAYYIB" (إذا كان طعاماً طيباً مسموحاً) أو "KHABITH" (إذا كان ممنوعاً/خبيثاً) أو "MODERATE" (إذا كان يحتاج شروطاً معينة كطهيه جيداً أو إزالة القشور).
- foodName: اسم الطعام المحلل.
- summary: ملخص سريع في سطر واحد.
- explanation: شرح تفصيلي مبسط ومقنع يوضح سبب التصنيف بناءً على رؤية الدكتور ضياء العوضي والطب الوقائي.
- nutritionalHighlights: مصفوفة نصوص تحتوي على 3 إلى 5 فوائد أو أضرار غذائية أو تأثيرات على الهضم والقولون.
- tayyibAlternative: إذا كان الطعام خبيثاً، يقترح البديل الطيب والآمن الصحي. إذا كان طيباً يُكتب "هذا الطعام طيب ومناسب".
- drTips: نصيحة دقيقة وموجهة من إرشادات الدكتور ضياء العوضي (مثل طريقة الطهي، المضغ، الشرب، الوقت المناسب).
    `;

    const parts: Array<{ text?: string; inlineData?: { mimeType: string; data: string } }> = [];

    if (imageBase64) {
      // Extract mime type and base64 string
      const match = imageBase64.match(/^data:(image\/\w+);base64,(.+)$/);
      if (match) {
        parts.push({
          inlineData: {
            mimeType: match[1],
            data: match[2],
          },
        });
      }
    }

    if (foodQuery) {
      parts.push({ text: `فحص هذا الطعام/المكونات: ${foodQuery}` });
    } else {
      parts.push({ text: "قم بتحليل هذا الطعام الظاهر في الصورة وتقييمه في نظام الدكتور ضياء عوضي." });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: { parts },
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            status: { type: Type.STRING, description: "TAYYIB or KHABITH or MODERATE" },
            foodName: { type: Type.STRING },
            summary: { type: Type.STRING },
            explanation: { type: Type.STRING },
            nutritionalHighlights: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            tayyibAlternative: { type: Type.STRING },
            drTips: { type: Type.STRING },
          },
          required: ["status", "foodName", "summary", "explanation", "nutritionalHighlights", "tayyibAlternative", "drTips"],
        },
      },
    });

    const jsonText = response.text || "{}";
    const data = JSON.parse(jsonText);
    return res.json(data);
  } catch (error: any) {
    console.error("Error in check-food:", error);
    return res.status(500).json({
      error: error?.message || "حدث خطأ أثناء فحص الطعام بالذكاء الاصطناعي.",
    });
  }
});

// AI Doctor Consultation Bot Endpoint
app.post("/api/gemini/ask-bot", async (req, res) => {
  try {
    const { question } = req.body;
    if (!question) {
      return res.status(400).json({ error: "يرجى كتابة السؤال أولاً." });
    }

    const ai = getGeminiClient();

    const systemInstruction = `
أنت المساعد الذكي لنظام "الطيبات والخبيثات" المتخصص في الفلسفة التغذوية والصحية للدكتور ضياء العوضي.
أجب على أسئلة المستخدم بأسلوب طبي، دافئ، مشجع ومستند إلى المبادئ الأساسية للدكتور ضياء عوضي:
- التركيز على الأطعمة الفطرية غير المصنعة (الطيبات).
- الحذر شديد من الزيوت النباتية المكررة، السكر الأبيض، والمواد الحافظة والألبان التجارية المصنعة.
- تقديم النصيحة حول صحة الجهاز الهضمي، القولون، النوم، التعرض للشمس، والشرب المعتدل.
- استشهد بالقيم التغذوية والدينية الفطرية (كُلوُا مِن طَيِّبَاتِ مَا رَزَقْنَاكُمْ).
- إذا سألك المستخدم عن حالة مرضية معقدة، ذكّره بلطف أن هذه معلومات تثقيفية وعليه استشارة الطبيب المباشر.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: question,
      config: {
        systemInstruction,
      },
    });

    return res.json({ answer: response.text || "عذراً، لم أستطع توليد إجابة في الوقت الحالي." });
  } catch (error: any) {
    console.error("Error in ask-bot:", error);
    return res.status(500).json({
      error: error?.message || "حدث خطأ أثناء الاتصال بالمساعد الذكي.",
    });
  }
});

// Vite middleware in dev mode / Static delivery in prod mode
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server is running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
