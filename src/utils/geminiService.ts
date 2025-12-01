const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const GEMINI_VISION_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent';
const GEMINI_TEXT_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent';

export interface DiseaseAnalysisResult {
  diseaseName: string;
  confidence: number;
  affectedCrops: string[];
  symptoms: string[];
  treatments: string[];
  severity: 'low' | 'medium' | 'high';
  explanation: string;
  preventionTips: string[];
}

export interface CropPriceInfo {
  cropName: string;
  priceRange: {
    min: number;
    max: number;
    average: number;
    currency: string;
  };
  marketTrend: string;
  bestTimeToSell: string;
  regionalInfo: string;
}

function base64ToGenerativePart(base64Data: string, mimeType: string) {
  return {
    inlineData: {
      data: base64Data.split(',')[1],
      mimeType,
    },
  };
}

export async function analyzeCropDisease(imageDataUrl: string, location?: string): Promise<DiseaseAnalysisResult> {
  if (!GEMINI_API_KEY || GEMINI_API_KEY === 'YOUR_API_KEY_HERE') {
    throw new Error('Gemini API key not configured. Please add VITE_GEMINI_API_KEY to your .env file. Get a free key at: https://aistudio.google.com/app/apikey');
  }

  const imagePart = base64ToGenerativePart(imageDataUrl, 'image/jpeg');

  const prompt = `You are an expert agricultural pathologist. Analyze this crop/plant leaf image and provide a detailed disease diagnosis.

${location ? `Location: ${location}` : ''}

IMPORTANT: You must respond with ONLY valid JSON. Do not include any explanatory text before or after the JSON.

Provide your response in exactly this JSON format:
{
  "diseaseName": "Name of the disease",
  "confidence": 85,
  "affectedCrops": ["Crop 1", "Crop 2"],
  "symptoms": ["Symptom 1", "Symptom 2", "Symptom 3"],
  "treatments": ["Treatment step 1", "Treatment step 2", "Treatment step 3"],
  "severity": "low",
  "explanation": "Detailed explanation about the disease, its causes, and impact",
  "preventionTips": ["Prevention tip 1", "Prevention tip 2", "Prevention tip 3"]
}

Rules:
- severity must be exactly one of: "low", "medium", or "high"
- confidence must be a number between 0 and 100
- Be specific and accurate. If you cannot identify a disease, set confidence below 50 and provide general plant health advice.`;

  try {
    const response = await fetch(`${GEMINI_VISION_API_URL}?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              { text: prompt },
              imagePart,
            ],
          },
        ],
        generationConfig: {
          temperature: 0.4,
          topK: 32,
          topP: 1,
          maxOutputTokens: 8192,
        },
      }),
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw new Error(error.error?.message || 'Failed to analyze image with Gemini AI');
    }

    const data = await response.json();

    console.log('=== GEMINI RAW RESPONSE ===');
    console.log('Full response:', JSON.stringify(data, null, 2));

    // Check if response was truncated
    if (data.candidates[0].finishReason === 'MAX_TOKENS') {
      console.error('Response was truncated due to MAX_TOKENS');
      throw new Error('AI response was too long. Please try again or use a smaller image.');
    }

    // Check if content exists
    if (!data.candidates[0].content || !data.candidates[0].content.parts || !data.candidates[0].content.parts[0]) {
      console.error('No content in response:', data.candidates[0]);
      throw new Error('AI did not return a valid response. Please try again.');
    }

    const text = data.candidates[0].content.parts[0].text;
    console.log('=== GEMINI TEXT RESPONSE ===');
    console.log(text);
    console.log('=== END GEMINI RESPONSE ===');

    // Try to extract JSON from markdown code blocks first
    let jsonText = text;
    const codeBlockMatch = text.match(/```(?:json)?\s*([\s\S]*?)```/);
    if (codeBlockMatch) {
      console.log('Found JSON in code block');
      jsonText = codeBlockMatch[1].trim();
    } else {
      // Fall back to extracting first JSON object
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        console.log('Found JSON object');
        jsonText = jsonMatch[0];
      } else {
        console.log('No JSON found in response');
      }
    }

    console.log('=== EXTRACTED JSON TEXT ===');
    console.log(jsonText);
    console.log('=== END EXTRACTED JSON ===');

    try {
      const result = JSON.parse(jsonText);
      console.log('Successfully parsed JSON:', result);
      return result;
    } catch (parseError) {
      console.error('JSON Parse Error:', parseError);
      console.error('Failed to parse AI response. Raw text:', text);
      console.error('Extracted JSON text:', jsonText);
      throw new Error('Invalid response format from AI');
    }
  } catch (error) {
    console.error('Gemini API error:', error);
    throw error;
  }
}

export async function getCropPriceInfo(cropName: string, location: string): Promise<CropPriceInfo> {
  if (!GEMINI_API_KEY || GEMINI_API_KEY === 'YOUR_API_KEY_HERE') {
    throw new Error('Gemini API key not configured. Please add VITE_GEMINI_API_KEY to your .env file.');
  }

  console.log('Getting crop price info for:', cropName, 'in', location);

  const prompt = `Provide current market price information for ${cropName} in ${location} region in India.

CRITICAL: All prices MUST be in Indian Rupees (INR/₹) per quintal (100 kg).

IMPORTANT: You must respond with ONLY valid JSON. Do not include any explanatory text before or after the JSON.

Provide your response in exactly this JSON format:
{
  "cropName": "${cropName}",
  "priceRange": {
    "min": 2000,
    "max": 2800,
    "average": 2400,
    "currency": "INR"
  },
  "marketTrend": "Prices are stable/rising/falling due to...",
  "bestTimeToSell": "Specific advice on when to sell",
  "regionalInfo": "Regional market insights and factors affecting prices in India"
}

Rules:
- Prices MUST be in INR (Indian Rupees) per quintal
- Currency field MUST be "INR"
- Consider Indian market conditions, Mandi prices, MSP (Minimum Support Price)
- Be realistic based on current Indian agricultural market
- Consider seasonal factors, supply-demand, and regional conditions in India`;

  try {
    const response = await fetch(`${GEMINI_TEXT_API_URL}?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              { text: prompt },
            ],
          },
        ],
        generationConfig: {
          temperature: 0.7,
          topK: 32,
          topP: 1,
          maxOutputTokens: 4096,
        },
      }),
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      console.error('Gemini API error response:', error);
      throw new Error(error.error?.message || 'Failed to get crop price information from Gemini AI');
    }

    const data = await response.json();

    console.log('=== GEMINI PRICE INFO RAW RESPONSE ===');
    console.log('Full response:', JSON.stringify(data, null, 2));

    // Check if response was truncated
    if (data.candidates[0].finishReason === 'MAX_TOKENS') {
      console.error('Price info response was truncated');
      throw new Error('AI response was too long. Please try again.');
    }

    // Check if content exists
    if (!data.candidates[0].content || !data.candidates[0].content.parts || !data.candidates[0].content.parts[0]) {
      console.error('No content in price info response:', data.candidates[0]);
      throw new Error('AI did not return valid price information. Please try again.');
    }

    const text = data.candidates[0].content.parts[0].text;
    console.log('=== GEMINI PRICE INFO TEXT ===');
    console.log(text);
    console.log('=== END ===');

    // Try to extract JSON from markdown code blocks first
    let jsonText = text;
    const codeBlockMatch = text.match(/```(?:json)?\s*([\s\S]*?)```/);
    if (codeBlockMatch) {
      console.log('Found JSON in code block');
      jsonText = codeBlockMatch[1].trim();
    } else {
      // Fall back to extracting first JSON object
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        console.log('Found JSON object');
        jsonText = jsonMatch[0];
      } else {
        console.log('No JSON found in response');
      }
    }

    console.log('=== EXTRACTED JSON ===');
    console.log(jsonText);

    try {
      const result = JSON.parse(jsonText);
      console.log('Successfully parsed:', result);
      return result;
    } catch (parseError) {
      console.error('JSON Parse Error:', parseError);
      console.error('Raw text:', text);
      console.error('Extracted:', jsonText);
      throw new Error('Invalid response format from AI');
    }
  } catch (error) {
    console.error('Gemini API error:', error);
    throw error;
  }
}

export async function getExplainableAI(diseaseName: string, cropType: string): Promise<string> {
  if (!GEMINI_API_KEY || GEMINI_API_KEY === 'YOUR_API_KEY_HERE') {
    throw new Error('Gemini API key not configured');
  }

  const prompt = `Provide a detailed, educational explanation about ${diseaseName} affecting ${cropType}.

Include:
1. What causes this disease (pathogens, environmental factors)
2. How it spreads and life cycle
3. Why certain treatments work
4. Economic impact on farmers
5. Scientific background in simple terms
6. Recent research or advances in treatment

Write in a clear, educational tone suitable for farmers. Keep it concise but informative (300-400 words).`;

  try {
    const response = await fetch(`${GEMINI_TEXT_API_URL}?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              { text: prompt },
            ],
          },
        ],
        generationConfig: {
          temperature: 0.7,
          topK: 32,
          topP: 1,
          maxOutputTokens: 2048,
        },
      }),
    });

    if (!response.ok) {
      throw new Error('Failed to get explainable AI information');
    }

    const data = await response.json();

    // Check if content exists
    if (!data.candidates[0].content || !data.candidates[0].content.parts || !data.candidates[0].content.parts[0]) {
      console.error('No content in explainable AI response:', data.candidates[0]);
      throw new Error('AI did not return valid explanation. Please try again.');
    }

    return data.candidates[0].content.parts[0].text;
  } catch (error) {
    console.error('Gemini API error:', error);
    throw error;
  }
}
