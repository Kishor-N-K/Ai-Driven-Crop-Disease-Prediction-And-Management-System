import { useState, useEffect } from 'react';
import { ThermometerSun, Droplets, Beaker, Save, AlertTriangle, MapPin, Wind, CloudRain, Loader2 } from 'lucide-react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { useToast } from '../components/Toast';
import { useTranslation } from '../utils/translations';
import { supabase } from '../lib/supabase';
import { getWeatherByLocation, type WeatherData } from '../utils/weatherService';
import type { LanguageCode } from '../types/database';

interface SensorSimulatorProps {
  userId: string;
  language: LanguageCode;
}

export function SensorSimulator({ userId, language }: SensorSimulatorProps) {
  const { t } = useTranslation(language);
  const { showToast } = useToast();
  const [temperature, setTemperature] = useState(25);
  const [moisture, setMoisture] = useState(50);
  const [phLevel, setPhLevel] = useState(7.0);
  const [saving, setSaving] = useState(false);
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [weatherLoading, setWeatherLoading] = useState(true);
  const [weatherError, setWeatherError] = useState<string | null>(null);

  useEffect(() => {
    loadWeatherData();
  }, []);

  const loadWeatherData = async () => {
    try {
      setWeatherLoading(true);
      setWeatherError(null);
      const data = await getWeatherByLocation();
      setWeather(data);
    } catch (error) {
      setWeatherError('Unable to load weather data. Please check location permissions.');
      showToast('error', 'Failed to load weather data');
    } finally {
      setWeatherLoading(false);
    }
  };

  const saveSensorData = async () => {
    setSaving(true);
    try {
      await supabase.from('sensor_readings').insert({
        user_id: userId,
        temperature,
        soil_moisture: moisture,
        ph_level: phLevel,
      });
      showToast('success', 'Sensor data saved successfully!');
    } catch (error) {
      showToast('error', 'Failed to save sensor data');
    } finally {
      setSaving(false);
    }
  };

  const getTemperatureColor = () => {
    if (temperature < 15) return 'text-info';
    if (temperature > 35) return 'text-danger';
    return 'text-success';
  };

  const getMoistureColor = () => {
    if (moisture < 20) return 'text-danger';
    if (moisture < 40) return 'text-warning';
    return 'text-success';
  };

  const getPhColor = () => {
    if (phLevel < 6.0 || phLevel > 7.5) return 'text-warning';
    return 'text-success';
  };

  return (
    <div className="pb-20 px-4 pt-4">
      <h1 className="text-2xl font-bold text-neutral-900 high-contrast-text mb-2">
        {t('sensors')} Simulator
      </h1>
      <p className="text-neutral-600 mb-6">
        Adjust sensor values to simulate farm conditions
      </p>

      {weatherLoading && (
        <Card className="mb-6 bg-gradient-to-br from-sky-50 to-blue-50">
          <div className="flex items-center justify-center gap-3 py-4">
            <Loader2 className="animate-spin text-primary-600" size={24} />
            <span className="text-neutral-700">Loading weather data...</span>
          </div>
        </Card>
      )}

      {weatherError && (
        <Card className="mb-6 bg-warning-light border-2 border-warning">
          <div className="text-center">
            <AlertTriangle className="mx-auto text-warning mb-2" size={32} />
            <p className="text-sm text-neutral-700 mb-3">{weatherError}</p>
            {weatherError.includes('API key') && (
              <a
                href="https://openweathermap.org/api"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-primary-600 hover:text-primary-700 font-semibold underline block mb-3"
              >
                Get Free API Key Here
              </a>
            )}
            <Button
              size="sm"
              variant="outline"
              onClick={loadWeatherData}
              className="mt-2"
            >
              Retry
            </Button>
          </div>
        </Card>
      )}

      {weather && !weatherLoading && (
        <Card className="mb-6 bg-gradient-to-br from-sky-50 to-blue-50">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="font-bold text-neutral-900 text-lg mb-1">Current Weather</h3>
              <div className="flex items-center gap-1 text-sm text-neutral-600">
                <MapPin size={14} />
                <span>{weather.location}</span>
              </div>
            </div>
            <div className="text-right">
              <p className="text-4xl font-bold text-primary-600">{weather.temperature}°C</p>
              <p className="text-sm text-neutral-600">{weather.condition}</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="text-center p-3 bg-white/50 rounded-lg">
              <Droplets className="mx-auto text-blue-600 mb-1" size={24} />
              <p className="text-sm text-neutral-600">Humidity</p>
              <p className="font-bold text-neutral-900">{weather.humidity}%</p>
            </div>

            <div className="text-center p-3 bg-white/50 rounded-lg">
              <Wind className="mx-auto text-slate-600 mb-1" size={24} />
              <p className="text-sm text-neutral-600">Wind</p>
              <p className="font-bold text-neutral-900">{weather.windSpeed} km/h</p>
            </div>

            <div className="text-center p-3 bg-white/50 rounded-lg">
              <CloudRain className="mx-auto text-indigo-600 mb-1" size={24} />
              <p className="text-sm text-neutral-600">Rainfall</p>
              <p className="font-bold text-neutral-900">{weather.rainfall} mm</p>
            </div>
          </div>
        </Card>
      )}

      <h2 className="text-xl font-bold text-neutral-900 mb-4 mt-6">Sensor Controls</h2>

      <Card className="mb-4">
        <div className="flex items-start gap-3 mb-4">
          <ThermometerSun className={`${getTemperatureColor()} flex-shrink-0`} size={32} />
          <div className="flex-1">
            <h3 className="font-bold text-neutral-900 mb-1">{t('temperature')}</h3>
            <p className={`text-3xl font-bold ${getTemperatureColor()}`}>{temperature}°C</p>
          </div>
        </div>

        <input
          type="range"
          min="0"
          max="50"
          value={temperature}
          onChange={(e) => setTemperature(parseInt(e.target.value))}
          className="w-full h-3 bg-neutral-200 rounded-lg appearance-none cursor-pointer slider"
        />

        <div className="flex justify-between text-xs text-neutral-600 mt-2">
          <span>0°C</span>
          <span>25°C</span>
          <span>50°C</span>
        </div>

        {(temperature < 15 || temperature > 35) && (
          <div className="mt-3 flex items-center gap-2 text-sm text-warning">
            <AlertTriangle size={16} />
            <span>Temperature is outside optimal range (15-35°C)</span>
          </div>
        )}
      </Card>

      <Card className="mb-4">
        <div className="flex items-start gap-3 mb-4">
          <Droplets className={`${getMoistureColor()} flex-shrink-0`} size={32} />
          <div className="flex-1">
            <h3 className="font-bold text-neutral-900 mb-1">{t('soil_moisture')}</h3>
            <p className={`text-3xl font-bold ${getMoistureColor()}`}>{moisture}%</p>
          </div>
        </div>

        <input
          type="range"
          min="0"
          max="100"
          value={moisture}
          onChange={(e) => setMoisture(parseInt(e.target.value))}
          className="w-full h-3 bg-neutral-200 rounded-lg appearance-none cursor-pointer slider"
        />

        <div className="flex justify-between text-xs text-neutral-600 mt-2">
          <span>0%</span>
          <span>50%</span>
          <span>100%</span>
        </div>

        {moisture < 20 && (
          <div className="mt-3 flex items-center gap-2 text-sm text-danger font-semibold">
            <AlertTriangle size={16} />
            <span>Critical: Watering needed immediately!</span>
          </div>
        )}

        {moisture >= 20 && moisture < 40 && (
          <div className="mt-3 flex items-center gap-2 text-sm text-warning">
            <AlertTriangle size={16} />
            <span>Warning: Soil moisture is low</span>
          </div>
        )}
      </Card>

      <Card className="mb-6">
        <div className="flex items-start gap-3 mb-4">
          <Beaker className={`${getPhColor()} flex-shrink-0`} size={32} />
          <div className="flex-1">
            <h3 className="font-bold text-neutral-900 mb-1">{t('ph_level')}</h3>
            <p className={`text-3xl font-bold ${getPhColor()}`}>{phLevel.toFixed(1)}</p>
          </div>
        </div>

        <input
          type="range"
          min="0"
          max="14"
          step="0.1"
          value={phLevel}
          onChange={(e) => setPhLevel(parseFloat(e.target.value))}
          className="w-full h-3 bg-neutral-200 rounded-lg appearance-none cursor-pointer slider"
        />

        <div className="flex justify-between text-xs text-neutral-600 mt-2">
          <span>0 (Acidic)</span>
          <span>7 (Neutral)</span>
          <span>14 (Alkaline)</span>
        </div>

        {(phLevel < 6.0 || phLevel > 7.5) && (
          <div className="mt-3 flex items-center gap-2 text-sm text-warning">
            <AlertTriangle size={16} />
            <span>pH is outside optimal range (6.0-7.5) for most crops</span>
          </div>
        )}
      </Card>

      <Button
        fullWidth
        size="lg"
        onClick={saveSensorData}
        loading={saving}
      >
        <Save size={20} />
        Save Sensor Reading
      </Button>

      <Card className="mt-6 bg-info-light">
        <p className="text-sm text-neutral-700">
          <strong>Note:</strong> This is a simulated sensor interface. Adjust the sliders to test different environmental conditions and see how they affect your farm monitoring system.
        </p>
      </Card>

      <style>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          width: 24px;
          height: 24px;
          background: #16a34a;
          cursor: pointer;
          border-radius: 50%;
          box-shadow: 0 2px 4px rgba(0,0,0,0.2);
        }

        .slider::-moz-range-thumb {
          width: 24px;
          height: 24px;
          background: #16a34a;
          cursor: pointer;
          border-radius: 50%;
          border: none;
          box-shadow: 0 2px 4px rgba(0,0,0,0.2);
        }
      `}</style>
    </div>
  );
}
