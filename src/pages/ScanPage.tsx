import { useState, useRef, useEffect } from 'react';
import { Camera, Upload, Loader2, CheckCircle, AlertCircle, X, XCircle, BookOpen, DollarSign } from 'lucide-react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { useToast } from '../components/Toast';
import { useTranslation } from '../utils/translations';
import { validateCropImage } from '../utils/mockData';
import { analyzeCropDisease, getExplainableAI, getCropPriceInfo } from '../utils/geminiService';
import { getWeatherByLocation } from '../utils/weatherService';
import { supabase } from '../lib/supabase';
import type { LanguageCode } from '../types/database';

interface ScanPageProps {
  userId: string;
  language: LanguageCode;
  voiceAction?: string | null;
  onActionComplete?: () => void;
}

export function ScanPage({ userId, language, voiceAction, onActionComplete }: ScanPageProps) {
  const { t } = useTranslation(language);
  const { showToast } = useToast();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [validating, setValidating] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [result, setResult] = useState<any>(null);
  const [showCamera, setShowCamera] = useState(false);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [explainableAI, setExplainableAI] = useState<string | null>(null);
  const [loadingExplanation, setLoadingExplanation] = useState(false);
  const [priceInfo, setPriceInfo] = useState<any>(null);
  const [loadingPrice, setLoadingPrice] = useState(false);
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const galleryInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const analyzeButtonRef = useRef<HTMLButtonElement>(null);
  const newScanButtonRef = useRef<HTMLButtonElement>(null);
  const learnMoreButtonRef = useRef<HTMLButtonElement>(null);
  const priceButtonRef = useRef<HTMLButtonElement>(null);

  const handleImageSelect = async (file: File) => {
    const reader = new FileReader();
    reader.onloadend = async () => {
      const imageData = reader.result as string;
      setValidating(true);
      setValidationError(null);

      const validation = await validateCropImage(imageData);
      setValidating(false);

      if (validation.isValid) {
        setSelectedImage(imageData);
        setResult(null);
        if (validation.reason) {
          showToast('info', validation.reason);
        }
      } else {
        setValidationError(validation.reason || 'Invalid image');
        showToast('error', validation.reason || 'Invalid image');
      }
    };
    reader.readAsDataURL(file);
  };

  useEffect(() => {
    if (voiceAction) {
      handleVoiceAction(voiceAction);
      onActionComplete?.();
    }
  }, [voiceAction]);

  const handleVoiceAction = (action: string) => {
    switch (action) {
      case 'take_photo':
        startCamera();
        break;
      case 'upload_image':
        galleryInputRef.current?.click();
        break;
      case 'analyze_image':
        if (selectedImage && !analyzing) {
          handleAnalyze();
        }
        break;
      case 'new_scan':
        setSelectedImage(null);
        setResult(null);
        setExplainableAI(null);
        setPriceInfo(null);
        break;
      case 'learn_more':
        if (result && !loadingExplanation && !explainableAI) {
          loadExplainableAI();
        }
        break;
      case 'crop_prices':
        if (result && !loadingPrice && !priceInfo && result.confidence >= 40) {
          loadPriceInfo();
        } else if (result && result.confidence < 40) {
          showToast('error', language === 'hi'
            ? 'कम आत्मविश्वास के कारण मूल्य जानकारी उपलब्ध नहीं है'
            : 'Price information unavailable due to low confidence');
        }
        break;
    }
  };

  const handleCameraCapture = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleImageSelect(e.target.files[0]);
    }
  };

  useEffect(() => {
    if (showCamera && stream && videoRef.current) {
      videoRef.current.srcObject = stream;
      videoRef.current.play().catch((err) => {
        console.error('Error playing video:', err);
      });
    }

    return () => {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, [showCamera, stream]);

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: 'environment',
          width: { ideal: 1920 },
          height: { ideal: 1080 }
        },
        audio: false,
      });
      setStream(mediaStream);
      setShowCamera(true);
    } catch (error) {
      console.error('Camera access error:', error);
      showToast('error', 'Camera access denied. Using file upload instead.');
      cameraInputRef.current?.click();
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      setStream(null);
    }
    setShowCamera(false);
  };

  const capturePhoto = async () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.save();
        ctx.scale(-1, 1);
        ctx.drawImage(video, -canvas.width, 0, canvas.width, canvas.height);
        ctx.restore();
        const imageData = canvas.toDataURL('image/jpeg', 0.9);
        stopCamera();

        setValidating(true);
        setValidationError(null);

        const validation = await validateCropImage(imageData);
        setValidating(false);

        if (validation.isValid) {
          setSelectedImage(imageData);
          setResult(null);
          if (validation.reason) {
            showToast('info', validation.reason);
          }
        } else {
          setValidationError(validation.reason || 'Invalid image');
          showToast('error', validation.reason || 'Invalid image');
        }
      }
    }
  };

  const handleAnalyze = async () => {
    if (!selectedImage) return;

    setAnalyzing(true);
    setExplainableAI(null);
    setPriceInfo(null);

    try {
      let location = 'Unknown';
      try {
        const weather = await getWeatherByLocation();
        location = weather.location;
      } catch (error) {
        console.log('Could not get location for analysis');
      }

      const analysis = await analyzeCropDisease(selectedImage, location);

      const { data, error } = await supabase
        .from('disease_detections')
        .insert({
          user_id: userId,
          image_url: selectedImage,
          disease_name: analysis.diseaseName,
          confidence_score: analysis.confidence,
          crop_type: analysis.affectedCrops[0] || 'Unknown',
          severity: analysis.severity,
          bounding_box: { x: 10, y: 10, width: 80, height: 80 },
        })
        .select()
        .single();

      if (error) {
        showToast('error', 'Failed to save detection');
        setAnalyzing(false);
        return;
      }

      if (data) {
        await supabase.from('treatments').insert(
          analysis.treatments.map((treatment, index) => ({
            detection_id: data.id,
            treatment_step: treatment,
            step_order: index + 1,
          }))
        );
      }

      setResult({
        disease: {
          name: analysis.diseaseName,
          crops: analysis.affectedCrops,
          symptoms: analysis.symptoms,
          treatments: analysis.treatments,
          severity: analysis.severity,
        },
        confidence: analysis.confidence,
        explanation: analysis.explanation,
        preventionTips: analysis.preventionTips,
        detectionId: data?.id,
        location,
        cropType: analysis.affectedCrops[0] || 'Unknown',
      });

      showToast('success', 'Analysis complete!');
    } catch (error: any) {
      showToast('error', error.message || 'Analysis failed');
      console.error('Analysis error:', error);
    } finally {
      setAnalyzing(false);
    }
  };

  const loadExplainableAI = async () => {
    if (!result) return;

    setLoadingExplanation(true);
    try {
      const explanation = await getExplainableAI(result.disease.name, result.cropType);
      setExplainableAI(explanation);
    } catch (error) {
      showToast('error', 'Failed to load detailed explanation');
    } finally {
      setLoadingExplanation(false);
    }
  };

  const loadPriceInfo = async () => {
    if (!result) {
      console.error('No result available');
      return;
    }

    if (!result.location) {
      console.error('No location available in result:', result);
      showToast('error', 'Location information not available');
      return;
    }

    console.log('Loading price info for:', result.cropType, 'in', result.location);
    setLoadingPrice(true);
    try {
      const prices = await getCropPriceInfo(result.cropType, result.location);
      setPriceInfo(prices);
    } catch (error: any) {
      console.error('Price info error:', error);
      showToast('error', error.message || 'Failed to load price information');
    } finally {
      setLoadingPrice(false);
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high':
        return 'text-danger bg-danger-light';
      case 'medium':
        return 'text-warning bg-warning-light';
      case 'low':
        return 'text-success bg-success-light';
      default:
        return 'text-neutral-600 bg-neutral-100';
    }
  };

  return (
    <div className="pb-20 px-4 pt-4">
      <h1 className="text-2xl font-bold text-neutral-900 high-contrast-text mb-6">
        {t('scan_crop')}
      </h1>

      {showCamera && (
        <div className="fixed inset-0 bg-black z-50 flex flex-col">
          <div className="flex-1 relative overflow-hidden">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="absolute inset-0 w-full h-full object-cover"
              style={{ transform: 'scaleX(-1)' }}
            />
            <canvas ref={canvasRef} className="hidden" />
            {!stream && (
              <div className="absolute inset-0 flex items-center justify-center">
                <Loader2 className="animate-spin text-white" size={48} />
              </div>
            )}
          </div>
          <div className="p-4 bg-neutral-900 flex gap-3">
            <Button
              variant="outline"
              fullWidth
              onClick={stopCamera}
              className="!bg-white !text-neutral-900 !border-neutral-300 hover:!bg-neutral-100"
            >
              <X size={20} />
              Cancel
            </Button>
            <Button
              variant="primary"
              fullWidth
              onClick={capturePhoto}
              disabled={!stream}
            >
              <Camera size={20} />
              Capture Photo
            </Button>
          </div>
        </div>
      )}

      {validating && (
        <Card className="p-8">
          <div className="text-center">
            <Loader2 className="animate-spin mx-auto text-primary-600 mb-4" size={64} />
            <h3 className="text-lg font-bold text-neutral-900 mb-2">
              Validating Image
            </h3>
            <p className="text-neutral-600">
              Checking if this is a crop or leaf image...
            </p>
          </div>
        </Card>
      )}

      {validationError && !validating && (
        <div className="space-y-4">
          <Card className="p-8 border-3 border-danger">
            <div className="text-center">
              <XCircle className="mx-auto text-danger mb-4" size={64} />
              <h3 className="text-lg font-bold text-danger mb-2">
                Invalid Image
              </h3>
              <p className="text-neutral-700 mb-6">
                {validationError}
              </p>
              <Button
                fullWidth
                onClick={() => {
                  setValidationError(null);
                }}
              >
                Try Another Image
              </Button>
            </div>
          </Card>
        </div>
      )}

      {!selectedImage && !result && !showCamera && !validating && !validationError && (
        <div className="space-y-4">
          <Card className="p-8">
            <div className="text-center">
              <Camera className="mx-auto text-primary-600 mb-4" size={64} />
              <h3 className="text-lg font-bold text-neutral-900 mb-2">
                Detect Crop Diseases
              </h3>
              <p className="text-neutral-600 mb-6">
                Take a photo or upload an image to identify diseases and get treatment recommendations
              </p>

              <div className="space-y-3">
                <input
                  ref={cameraInputRef}
                  type="file"
                  accept="image/*"
                  capture="environment"
                  onChange={handleCameraCapture}
                  className="hidden"
                />
                <Button
                  fullWidth
                  size="lg"
                  onClick={startCamera}
                >
                  <Camera size={24} />
                  {t('take_photo')}
                </Button>

                <input
                  ref={galleryInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleCameraCapture}
                  className="hidden"
                />
                <Button
                  fullWidth
                  size="lg"
                  variant="outline"
                  onClick={() => galleryInputRef.current?.click()}
                >
                  <Upload size={24} />
                  {t('upload_from_gallery')}
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}

      {selectedImage && !result && (
        <div className="space-y-4">
          <Card>
            <img
              src={selectedImage}
              alt="Selected crop"
              className="w-full rounded-lg mb-4"
            />
            <div className="space-y-3">
              <Button
                fullWidth
                size="lg"
                onClick={handleAnalyze}
                loading={analyzing}
              >
                {analyzing ? t('analyzing') : 'Analyze Image'}
              </Button>
              <Button
                fullWidth
                variant="outline"
                onClick={() => {
                  setSelectedImage(null);
                  setResult(null);
                }}
                disabled={analyzing}
              >
                Choose Different Image
              </Button>
            </div>
          </Card>

          {analyzing && (
            <Card className="text-center py-8">
              <Loader2 className="animate-spin mx-auto text-primary-600 mb-4" size={48} />
              <p className="text-lg font-semibold text-neutral-900">{t('scanning')}</p>
              <p className="text-neutral-600 mt-2">AI is analyzing your crop image...</p>
            </Card>
          )}
        </div>
      )}

      {result && (
        <div className="space-y-4">
          <Card>
            <img
              src={selectedImage}
              alt="Analyzed crop"
              className="w-full rounded-lg"
            />
          </Card>

          <Card>
            <div className="flex items-center gap-3 mb-4">
              <CheckCircle className="text-success flex-shrink-0" size={32} />
              <div>
                <h3 className="font-bold text-neutral-900">{t('disease_detected')}</h3>
                <p className="text-sm text-neutral-600">Analysis complete</p>
              </div>
            </div>

            <div className="bg-neutral-50 rounded-lg p-4 space-y-3">
              <div>
                <p className="text-sm text-neutral-600 mb-1">Disease Name</p>
                <p className="text-lg font-bold text-neutral-900">{result.disease.name}</p>
              </div>

              <div className="flex gap-4">
                <div className="flex-1">
                  <p className="text-sm text-neutral-600 mb-1">{t('confidence')}</p>
                  <p className="text-2xl font-bold text-primary-600">{result.confidence}%</p>
                </div>
                <div className="flex-1">
                  <p className="text-sm text-neutral-600 mb-1">{t('severity')}</p>
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-sm font-bold ${getSeverityColor(
                      result.disease.severity
                    )}`}
                  >
                    {result.disease.severity.toUpperCase()}
                  </span>
                </div>
              </div>

              <div>
                <p className="text-sm text-neutral-600 mb-1">Affected Crops</p>
                <p className="text-sm font-semibold text-neutral-900">
                  {result.disease.crops.join(', ')}
                </p>
              </div>
            </div>
          </Card>

          <Card>
            <h3 className="font-bold text-neutral-900 mb-3 flex items-center gap-2">
              <AlertCircle className="text-primary-600" size={20} />
              {t('recommended_treatments')}
            </h3>
            <div className="space-y-3">
              {result.disease.treatments.map((treatment: string, index: number) => (
                <div key={index} className="flex gap-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-primary-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                    {index + 1}
                  </div>
                  <p className="text-neutral-700 flex-1">{treatment}</p>
                </div>
              ))}
            </div>
          </Card>

          {result.explanation && (
            <Card className="bg-gradient-to-br from-blue-50 to-indigo-50">
              <h3 className="font-bold text-neutral-900 mb-3">Quick Insight</h3>
              <p className="text-sm text-neutral-700 leading-relaxed">{result.explanation}</p>
            </Card>
          )}

          {result.preventionTips && result.preventionTips.length > 0 && (
            <Card>
              <h3 className="font-bold text-neutral-900 mb-3 flex items-center gap-2">
                <CheckCircle className="text-success" size={20} />
                Prevention Tips
              </h3>
              <ul className="space-y-2">
                {result.preventionTips.map((tip: string, index: number) => (
                  <li key={index} className="flex gap-2 text-sm text-neutral-700">
                    <span className="text-success">•</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </Card>
          )}

          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <Button
                variant="outline"
                onClick={loadExplainableAI}
                loading={loadingExplanation}
                disabled={!!explainableAI}
              >
                <BookOpen size={18} />
                Learn More
              </Button>
              <Button
                variant="outline"
                onClick={loadPriceInfo}
                loading={loadingPrice}
                disabled={!!priceInfo || result.confidence < 40}
              >
                <DollarSign size={18} />
                {language === 'hi' ? 'फसल मूल्य (₹)' : 'Crop Prices (₹)'}
              </Button>
            </div>
            {result.confidence < 40 && (
              <div className="bg-warning-light border border-warning rounded-lg p-3">
                <p className="text-xs text-warning-dark text-center">
                  {language === 'hi'
                    ? '⚠️ कम विश्वास स्कोर के कारण मूल्य जानकारी अनुपलब्ध है। सटीक पहचान के लिए एक स्पष्ट तस्वीर का प्रयास करें।'
                    : '⚠️ Price information unavailable due to low confidence score. Try a clearer photo for accurate identification.'}
                </p>
              </div>
            )}
          </div>

          {explainableAI && (
            <Card className="bg-gradient-to-br from-amber-50 to-orange-50">
              <h3 className="font-bold text-neutral-900 mb-3 flex items-center gap-2">
                <BookOpen className="text-amber-600" size={20} />
                Detailed Explanation
              </h3>
              <div className="prose prose-sm max-w-none">
                <p className="text-neutral-700 leading-relaxed whitespace-pre-line">{explainableAI}</p>
              </div>
            </Card>
          )}

          {priceInfo && (
            <Card className="bg-gradient-to-br from-green-50 to-emerald-50">
              <h3 className="font-bold text-neutral-900 mb-3 flex items-center gap-2">
                <DollarSign className="text-green-600" size={20} />
                Market Price Information
              </h3>
              <div className="space-y-3">
                <div className="bg-white/60 rounded-lg p-3">
                  <p className="text-sm text-neutral-600 mb-1">Price Range (₹ per quintal)</p>
                  <p className="text-2xl font-bold text-green-600">
                    ₹{priceInfo.priceRange.min} - ₹{priceInfo.priceRange.max}
                  </p>
                  <p className="text-sm text-neutral-600 mt-1">
                    Average: ₹{priceInfo.priceRange.average}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-neutral-900 mb-1">Market Trend</p>
                  <p className="text-sm text-neutral-700">{priceInfo.marketTrend}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-neutral-900 mb-1">Best Time to Sell</p>
                  <p className="text-sm text-neutral-700">{priceInfo.bestTimeToSell}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-neutral-900 mb-1">Regional Insights</p>
                  <p className="text-sm text-neutral-700">{priceInfo.regionalInfo}</p>
                </div>
              </div>
            </Card>
          )}

          <Button
            fullWidth
            variant="outline"
            onClick={() => {
              setSelectedImage(null);
              setResult(null);
              setExplainableAI(null);
              setPriceInfo(null);
            }}
          >
            Scan Another Crop
          </Button>
        </div>
      )}
    </div>
  );
}
