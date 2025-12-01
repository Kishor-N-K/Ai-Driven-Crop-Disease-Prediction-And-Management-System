import { useEffect, useState } from 'react';
import { Camera, CloudSun, Droplets, ThermometerSun, AlertTriangle, Clock } from 'lucide-react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { useTranslation } from '../utils/translations';
import { generateMockSensorData } from '../utils/mockData';
import { getWeatherByLocation, type WeatherData } from '../utils/weatherService';
import type { LanguageCode, DiseaseDetection, Alert } from '../types/database';
import { supabase } from '../lib/supabase';

interface FarmerDashboardProps {
  userId: string;
  language: LanguageCode;
  onNavigateToScan: () => void;
  onNavigateToAlerts: () => void;
  onNavigateToHistory: (scanId?: string) => void;
}

export function FarmerDashboard({
  userId,
  language,
  onNavigateToScan,
  onNavigateToAlerts,
  onNavigateToHistory,
}: FarmerDashboardProps) {
  const { t } = useTranslation(language);
  const [recentScans, setRecentScans] = useState<DiseaseDetection[]>([]);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [sensorData, setSensorData] = useState(generateMockSensorData());
  const [weather, setWeather] = useState<WeatherData | null>(null);

  useEffect(() => {
    loadRecentScans();
    loadAlerts();
    loadWeather();
    const interval = setInterval(() => {
      setSensorData(generateMockSensorData());
    }, 10000);
    return () => clearInterval(interval);
  }, [userId]);

  const loadWeather = async () => {
    try {
      const data = await getWeatherByLocation();
      setWeather(data);
    } catch (error) {
      console.error('Weather load failed:', error);
    }
  };

  const loadRecentScans = async () => {
    const { data } = await supabase
      .from('disease_detections')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(3);

    if (data) setRecentScans(data);
  };

  const loadAlerts = async () => {
    const { data } = await supabase
      .from('alerts')
      .select('*')
      .eq('is_active', true)
      .order('created_at', { ascending: false })
      .limit(3);

    if (data) setAlerts(data);
  };

  const getSeverityColor = (moisture: number) => {
    if (moisture < 20) return 'text-danger';
    if (moisture < 40) return 'text-warning';
    return 'text-success';
  };

  return (
    <div className="pb-20 px-4 pt-4 space-y-4">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-neutral-900 high-contrast-text mb-1">
          {t('app_name')}
        </h1>
        <p className="text-neutral-600">{t('tagline')}</p>
      </div>

      <Button
        variant="primary"
        fullWidth
        size="lg"
        onClick={onNavigateToScan}
        className="mb-6"
      >
        <Camera size={24} />
        {t('scan_crop')}
      </Button>

      <Card>
        <div className="flex items-start gap-3">
          <CloudSun className="text-secondary-500 flex-shrink-0" size={40} />
          <div className="flex-1">
            <h3 className="font-bold text-neutral-900 mb-1">{t('weather')}</h3>
            {weather ? (
              <>
                <p className="text-2xl font-bold text-neutral-900">
                  {weather.temperature}°C
                </p>
                <p className="text-sm text-neutral-600">{weather.condition}</p>
                <div className="flex gap-4 mt-2 text-sm text-neutral-600">
                  <span>Humidity: {weather.humidity}%</span>
                  <span>Rainfall: {weather.rainfall}mm</span>
                </div>
              </>
            ) : (
              <p className="text-sm text-neutral-600">Loading weather...</p>
            )}
          </div>
        </div>
      </Card>

      <Card>
        <h3 className="font-bold text-neutral-900 mb-3 flex items-center gap-2">
          <ThermometerSun className="text-primary-600" size={20} />
          {t('sensor_status')}
        </h3>
        <div className="space-y-3">
          <div>
            <div className="flex justify-between mb-1">
              <span className="text-sm font-medium text-neutral-700">{t('temperature')}</span>
              <span className="text-sm font-bold text-neutral-900">{sensorData.temperature}°C</span>
            </div>
            <div className="h-2 bg-neutral-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-secondary-500 transition-all duration-500"
                style={{ width: `${(sensorData.temperature / 40) * 100}%` }}
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <span className="text-sm font-medium text-neutral-700">{t('soil_moisture')}</span>
              <span className={`text-sm font-bold ${getSeverityColor(sensorData.soilMoisture)}`}>
                {sensorData.soilMoisture}%
              </span>
            </div>
            <div className="h-2 bg-neutral-200 rounded-full overflow-hidden">
              <div
                className={`h-full transition-all duration-500 ${
                  sensorData.soilMoisture < 20
                    ? 'bg-danger'
                    : sensorData.soilMoisture < 40
                    ? 'bg-warning'
                    : 'bg-success'
                }`}
                style={{ width: `${sensorData.soilMoisture}%` }}
              />
            </div>
            {sensorData.soilMoisture < 20 && (
              <p className="text-xs text-danger font-semibold mt-1 flex items-center gap-1">
                <AlertTriangle size={12} />
                Watering needed!
              </p>
            )}
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <span className="text-sm font-medium text-neutral-700">{t('ph_level')}</span>
              <span className="text-sm font-bold text-neutral-900">{sensorData.phLevel}</span>
            </div>
            <div className="h-2 bg-neutral-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-primary-500 transition-all duration-500"
                style={{ width: `${(parseFloat(sensorData.phLevel) / 14) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </Card>

      <div>
        <div className="flex justify-between items-center mb-3">
          <h3 className="font-bold text-neutral-900">{t('recent_scans')}</h3>
          {recentScans.length > 0 && (
            <button
              onClick={onNavigateToHistory}
              className="text-sm text-primary-600 font-semibold"
            >
              View All
            </button>
          )}
        </div>

        {recentScans.length === 0 ? (
          <Card>
            <p className="text-center text-neutral-500 py-8">{t('no_scans')}</p>
          </Card>
        ) : (
          <div className="space-y-2">
            {recentScans.map((scan) => (
              <Card
                key={scan.id}
                className="flex items-center gap-3 cursor-pointer hover:bg-neutral-100 transition-colors"
                onClick={() => onNavigateToHistory(scan.id)}
              >
                <img
                  src={scan.image_url}
                  alt="Crop scan"
                  className="w-16 h-16 rounded-lg object-cover"
                />
                <div className="flex-1">
                  <p className="font-semibold text-neutral-900">{scan.disease_name}</p>
                  <p className="text-sm text-neutral-600">
                    {t('confidence')}: {scan.confidence_score}%
                  </p>
                </div>
                <Clock className="text-neutral-400" size={16} />
              </Card>
            ))}
          </div>
        )}
      </div>

      <div>
        <div className="flex justify-between items-center mb-3">
          <h3 className="font-bold text-neutral-900">{t('active_alerts')}</h3>
          {alerts.length > 0 && (
            <button
              onClick={onNavigateToAlerts}
              className="text-sm text-primary-600 font-semibold"
            >
              View All
            </button>
          )}
        </div>

        {alerts.length === 0 ? (
          <Card>
            <p className="text-center text-neutral-500 py-8">{t('no_alerts')}</p>
          </Card>
        ) : (
          <div className="space-y-2">
            {alerts.map((alert) => (
              <Card key={alert.id} className="border-l-4 border-warning">
                <div className="flex items-start gap-2">
                  <AlertTriangle className="text-warning flex-shrink-0 mt-1" size={20} />
                  <div>
                    <p className="font-semibold text-neutral-900">{alert.title}</p>
                    <p className="text-sm text-neutral-600 mt-1">{alert.message}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
