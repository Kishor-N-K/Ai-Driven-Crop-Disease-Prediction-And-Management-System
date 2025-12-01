import type { Severity } from '../types/database';

export interface MockDisease {
  name: string;
  crops: string[];
  symptoms: string[];
  treatments: string[];
  severity: Severity;
}

export const MOCK_DISEASES: MockDisease[] = [
  {
    name: 'Tomato Early Blight',
    crops: ['Tomato', 'Potato'],
    symptoms: ['Dark brown spots with concentric rings', 'Yellowing leaves', 'Leaf drop'],
    treatments: [
      'Remove and destroy infected leaves immediately',
      'Apply copper-based fungicide spray (Mancozeb or Chlorothalonil)',
      'Ensure proper plant spacing for air circulation',
      'Water at soil level to keep foliage dry',
    ],
    severity: 'medium',
  },
  {
    name: 'Powdery Mildew',
    crops: ['Grapes', 'Cucumber', 'Squash', 'Pumpkin'],
    symptoms: ['White powdery spots on leaves', 'Distorted leaf growth', 'Premature leaf drop'],
    treatments: [
      'Spray with neem oil solution (2-3 tablespoons per gallon)',
      'Apply sulfur-based fungicide in early morning',
      'Remove heavily infected leaves',
      'Improve air circulation around plants',
    ],
    severity: 'low',
  },
  {
    name: 'Bacterial Leaf Spot',
    crops: ['Pepper', 'Tomato'],
    symptoms: ['Water-soaked spots on leaves', 'Brown to black lesions', 'Yellow halos around spots'],
    treatments: [
      'Use copper-based bactericides weekly',
      'Remove and burn infected plant parts',
      'Avoid overhead watering',
      'Rotate crops annually to different locations',
    ],
    severity: 'high',
  },
  {
    name: 'Late Blight',
    crops: ['Tomato', 'Potato'],
    symptoms: ['Large brown blotches on leaves', 'White fuzzy growth on undersides', 'Rapid plant collapse'],
    treatments: [
      'Apply Mancozeb or Chlorothalonil fungicide immediately',
      'Destroy all infected plants to prevent spread',
      'Harvest healthy potatoes before disease spreads',
      'Do not compost infected material',
    ],
    severity: 'high',
  },
  {
    name: 'Septoria Leaf Spot',
    crops: ['Tomato'],
    symptoms: ['Circular spots with gray centers', 'Dark borders around spots', 'Lower leaves affected first'],
    treatments: [
      'Remove lower leaves that show symptoms',
      'Apply copper or sulfur-based fungicide',
      'Mulch around plants to prevent soil splash',
      'Space plants for better air flow',
    ],
    severity: 'medium',
  },
  {
    name: 'Anthracnose',
    crops: ['Mango', 'Papaya', 'Bean', 'Cucumber'],
    symptoms: ['Sunken black spots on fruits', 'Brown lesions on leaves', 'Fruit rot'],
    treatments: [
      'Spray copper oxychloride (3g per liter) every 15 days',
      'Remove infected fruits and leaves',
      'Harvest ripe fruits promptly',
      'Ensure proper drainage to reduce humidity',
    ],
    severity: 'medium',
  },
  {
    name: 'Rust Disease',
    crops: ['Wheat', 'Bean', 'Coffee'],
    symptoms: ['Orange-brown pustules on leaves', 'Yellowing of leaves', 'Reduced yield'],
    treatments: [
      'Apply propiconazole fungicide at first sign',
      'Use resistant varieties for planting',
      'Remove volunteer plants that harbor disease',
      'Ensure adequate plant nutrition',
    ],
    severity: 'medium',
  },
  {
    name: 'Downy Mildew',
    crops: ['Grape', 'Onion', 'Lettuce'],
    symptoms: ['Yellow patches on upper leaf surface', 'Gray-purple growth underneath', 'Leaf curling'],
    treatments: [
      'Apply Metalaxyl or Mancozeb fungicide',
      'Improve air circulation and reduce humidity',
      'Water in morning to allow foliage to dry',
      'Remove severely infected plants',
    ],
    severity: 'high',
  },
  {
    name: 'Fusarium Wilt',
    crops: ['Tomato', 'Banana', 'Cotton'],
    symptoms: ['Yellowing of lower leaves', 'Wilting during day', 'Brown vascular tissue'],
    treatments: [
      'Use resistant varieties (this is the best control)',
      'Solarize soil before planting',
      'Maintain proper soil pH (6.5-7.0)',
      'Remove and destroy infected plants immediately',
    ],
    severity: 'high',
  },
  {
    name: 'Black Spot',
    crops: ['Rose', 'Apple'],
    symptoms: ['Black circular spots on leaves', 'Yellow halos around spots', 'Premature leaf drop'],
    treatments: [
      'Apply neem oil spray weekly',
      'Remove fallen leaves from ground',
      'Prune to improve air circulation',
      'Use sulfur-based fungicide as preventive',
    ],
    severity: 'low',
  },
];

export function getRandomDisease(): MockDisease {
  return MOCK_DISEASES[Math.floor(Math.random() * MOCK_DISEASES.length)];
}

export async function validateCropImage(imageDataUrl: string): Promise<{
  isValid: boolean;
  confidence: number;
  reason?: string;
}> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        resolve({ isValid: false, confidence: 0, reason: 'Unable to process image' });
        return;
      }

      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0);

      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const pixels = imageData.data;

      let greenPixels = 0;
      let totalPixels = pixels.length / 4;
      let brownPixels = 0;
      let yellowPixels = 0;

      for (let i = 0; i < pixels.length; i += 4) {
        const r = pixels[i];
        const g = pixels[i + 1];
        const b = pixels[i + 2];

        if (g > r && g > b && g > 40) {
          greenPixels++;
        }

        if (r > 100 && g > 60 && b < 80 && Math.abs(r - g) < 50) {
          brownPixels++;
        }

        if (r > 150 && g > 150 && b < 100) {
          yellowPixels++;
        }
      }

      const greenPercentage = (greenPixels / totalPixels) * 100;
      const brownPercentage = (brownPixels / totalPixels) * 100;
      const yellowPercentage = (yellowPixels / totalPixels) * 100;
      const plantColorPercentage = greenPercentage + brownPercentage + yellowPercentage;

      const confidence = Math.min(95, Math.floor(plantColorPercentage * 1.5));

      if (plantColorPercentage > 15) {
        resolve({ isValid: true, confidence });
      } else if (plantColorPercentage > 8) {
        resolve({
          isValid: true,
          confidence: Math.floor(confidence * 0.7),
          reason: 'Low plant material detected, but proceeding with analysis'
        });
      } else {
        resolve({
          isValid: false,
          confidence: 0,
          reason: 'This does not appear to be a crop or leaf image. Please upload an image of a plant leaf or crop.'
        });
      }
    };

    img.onerror = () => {
      resolve({ isValid: false, confidence: 0, reason: 'Unable to load image' });
    };

    img.src = imageDataUrl;
  });
}

export function analyzeMockImage(): {
  disease: MockDisease;
  confidence: number;
  boundingBox: { x: number; y: number; width: number; height: number };
} {
  const disease = getRandomDisease();
  const confidence = Math.floor(Math.random() * 20) + 80;

  const boundingBox = {
    x: Math.floor(Math.random() * 30) + 10,
    y: Math.floor(Math.random() * 30) + 10,
    width: Math.floor(Math.random() * 40) + 40,
    height: Math.floor(Math.random() * 40) + 40,
  };

  return { disease, confidence, boundingBox };
}

export function generateMockSensorData() {
  return {
    temperature: Math.floor(Math.random() * 15) + 20,
    soilMoisture: Math.floor(Math.random() * 60) + 20,
    phLevel: (Math.random() * 2 + 6).toFixed(1),
  };
}

export const MOCK_WEATHER = {
  temperature: 28,
  condition: 'Partly Cloudy',
  humidity: 65,
  rainfall: 0,
  icon: 'cloud-sun',
};

export const CROP_TYPES = [
  'Tomato',
  'Potato',
  'Pepper',
  'Cucumber',
  'Wheat',
  'Rice',
  'Corn',
  'Bean',
  'Onion',
  'Grapes',
  'Mango',
  'Banana',
  'Cotton',
  'Sugarcane',
];
