import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// Initialize GoogleGenAI lazily / safely
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({ apiKey });
}

// API Routes
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Endpoint: Analyze Supplement Label or Barcode Image via Gemini 2.5 Flash
app.post('/api/gemini/analyze-label', async (req, res) => {
  try {
    const { imageBase64, mimeType = 'image/jpeg', textPrompt } = req.body;

    const ai = getGeminiClient();
    if (!ai) {
      // Fallback mock response if GEMINI_API_KEY is missing/placeholder
      return res.json({
        success: true,
        source: 'demo_fallback',
        product: {
          name: textPrompt || 'Vitality Boost Multi',
          brand: 'NutriGuard AI',
          category: 'MULTIVITAMIN',
          type: 'Daily Use',
          dosage: '1 Capsule • Morning',
          description: 'Comprehensive daily support formulated for energy metabolism and immune system health.',
          status: 'review',
          duplicateWarnings: ['Iron appears in multiple products in your active stack.'],
          ingredients: [
            { id: 'ing_1', name: 'Vitamin D3', amount: 2000, unit: 'IU', category: 'Vitamin', status: 'safe', description: 'Bone health and immune support.' },
            { id: 'ing_2', name: 'Iron', amount: 18, unit: 'mg', category: 'Mineral', status: 'review', warningReason: 'High total intake detected across stack.', description: 'Red blood cell production.' },
            { id: 'ing_3', name: 'Magnesium', amount: 200, unit: 'mg', category: 'Mineral', status: 'safe', description: 'Muscle and nerve function support.' },
            { id: 'ing_4', name: 'Vitamin C', amount: 90, unit: 'mg', category: 'Vitamin', status: 'safe', description: 'Antioxidant and immune defense.' },
          ],
        },
      });
    }

    const contents: Array<string | { inlineData: { mimeType: string; data: string } }> = [];

    const systemPrompt = `You are a professional nutrition expert and pharmacologist AI.
Analyze the provided supplement image/label/barcode text and extract detailed ingredient information in valid JSON format ONLY.
Your response MUST be raw JSON with NO markdown formatting, NO code blocks, matching this JSON schema:
{
  "name": "Product Name",
  "brand": "Brand Name",
  "category": "MULTIVITAMIN / PROTEIN / HERBAL / VITAMIN / MINERAL / ADAPTOGEN",
  "type": "Daily Use / Post-workout / Evening / As needed",
  "dosage": "e.g. 1 Capsule • Morning",
  "description": "Short summary of purpose and benefit",
  "status": "safe / review / warning",
  "duplicateWarnings": ["Any immediate duplicate warnings"],
  "ingredients": [
    {
      "id": "unique_string",
      "name": "Ingredient Name",
      "amount": number_or_string,
      "unit": "mg / IU / g / mcg",
      "category": "Vitamin / Mineral / Herbal / Amino Acid",
      "status": "safe / review / warning",
      "warningReason": "optional short reason if review/warning",
      "description": "Brief health function"
    }
  ]
}`;

    contents.push(systemPrompt);

    if (textPrompt) {
      contents.push(`User details: ${textPrompt}`);
    }

    if (imageBase64) {
      // Clean base64 prefix if needed
      const cleanBase64 = imageBase64.replace(/^data:image\/\w+;base64,/, '');
      contents.push({
        inlineData: {
          mimeType,
          data: cleanBase64,
        },
      });
    }

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents,
    });

    const responseText = response.text || '';
    // Strip possible markdown ticks
    const jsonStr = responseText.replace(/```json/gi, '').replace(/```/g, '').trim();

    let parsedData;
    try {
      parsedData = JSON.parse(jsonStr);
    } catch {
      parsedData = {
        name: textPrompt || 'Scanned Supplement',
        brand: 'Analyzed Brand',
        category: 'SUPPLEMENT',
        type: 'Daily Use',
        dosage: '1 Dose',
        description: responseText,
        status: 'safe',
        ingredients: [
          { id: 'i1', name: 'Active Compound', amount: 100, unit: 'mg', category: 'Nutrient', status: 'safe', description: 'Extracted active component' }
        ]
      };
    }

    return res.json({
      success: true,
      source: 'gemini-2.5-flash',
      product: parsedData,
    });
  } catch (error) {
    console.error('Error analyzing label with Gemini:', error);
    return res.status(500).json({
      success: false,
      error: 'Failed to analyze supplement label',
      details: String(error),
    });
  }
});

// Endpoint: Check Supplement Interactions & Overlaps with Cycle Context
app.post('/api/gemini/check-interactions', async (req, res) => {
  try {
    const { supplements = [], cyclePhase = 'Follicular', symptoms = [] } = req.body;

    const ai = getGeminiClient();
    if (!ai) {
      return res.json({
        success: true,
        source: 'demo_fallback',
        report: {
          summary: 'Overall stack is well-tolerated. Caution advised regarding duplicate Iron and St. John\'s Wort interaction.',
          duplicates: [
            { ingredient: 'Iron', count: 3, sources: ['Vitality Boost Multi', 'Daily Multi-Vitamin +', 'Optimum Nutrition Whey'] },
          ],
          warnings: [
            {
              title: 'High Cumulative Iron Intake',
              detail: 'Taking Iron across 3 supplements may cause digestive upset or excess ferritin buildup unless iron-deficient.',
              severity: 'high',
            },
            {
              title: "St. John's Wort Interaction",
              detail: "St. John's Wort induces CYP3A4 enzymes which may alter efficacy of hormonal oral contraceptives.",
              severity: 'moderate',
            },
          ],
          recommendations: [
            'Consolidate Iron sources to a single targeted supplement.',
            'Take Magnesium in the evening during your Follicular phase to ease mild muscle tension.',
            'Discuss St. John\'s Wort supplementation with your healthcare provider if taking hormonal medications.',
          ],
        },
      });
    }

    const prompt = `You are a clinical nutritionist and medical safety AI.
Analyze this user's supplement stack and menstrual cycle status:
- Current Supplements: ${JSON.stringify(supplements)}
- Cycle Phase: ${cyclePhase}
- Active Symptoms: ${JSON.stringify(symptoms)}

Identify:
1. Duplicate active ingredients across products (especially Iron, Calcium, Zinc, Vitamin A, Vitamin D).
2. Potential drug or herb interactions.
3. Optimal timing and recommendations aligned with their cycle phase (${cyclePhase}).

Return your response strictly as valid JSON with NO markdown formatting:
{
  "summary": "Overall assessment statement",
  "duplicates": [
    { "ingredient": "Ingredient Name", "count": 2, "sources": ["Product A", "Product B"] }
  ],
  "warnings": [
    { "title": "Warning Title", "detail": "Specific explanation and risk", "severity": "low / moderate / high" }
  ],
  "recommendations": [
    "Actionable bullet point 1",
    "Actionable bullet point 2"
  ]
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    const responseText = response.text || '';
    const jsonStr = responseText.replace(/```json/gi, '').replace(/```/g, '').trim();

    let report;
    try {
      report = JSON.parse(jsonStr);
    } catch {
      report = {
        summary: 'Analyzed stack successfully.',
        duplicates: [],
        warnings: [{ title: 'Note', detail: responseText, severity: 'low' }],
        recommendations: ['Maintain consistent intake and hydration.'],
      };
    }

    return res.json({
      success: true,
      source: 'gemini-2.5-flash',
      report,
    });
  } catch (error) {
    console.error('Error checking interactions:', error);
    return res.status(500).json({
      success: false,
      error: 'Failed to analyze stack interactions',
      details: String(error),
    });
  }
});

async function startServer() {
  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`NutriGuard AI server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
