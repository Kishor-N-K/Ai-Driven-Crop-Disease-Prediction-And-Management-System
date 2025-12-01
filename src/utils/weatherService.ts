export interface WeatherData {
  temperature: number;
  condition: string;
  humidity: number;
  rainfall: number;
  windSpeed: number;
  icon: string;
  location: string;
}

export interface LocationCoords {
  latitude: number;
  longitude: number;
}

const OPENWEATHER_API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;
const WEATHER_API_URL = 'https://api.openweathermap.org/data/2.5/weather';

export async function getCurrentLocation(): Promise<LocationCoords> {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation is not supported by your browser'));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
      },
      (error) => {
        reject(new Error(`Unable to get location: ${error.message}`));
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000,
      }
    );
  });
}

export async function getWeatherData(coords: LocationCoords): Promise<WeatherData> {
  const url = `${WEATHER_API_URL}?lat=${coords.latitude}&lon=${coords.longitude}&units=metric&appid=${OPENWEATHER_API_KEY}`;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || 'Weather data not available. Please check your API key.');
    }

    const data = await response.json();

    return {
      temperature: Math.round(data.main.temp),
      condition: data.weather[0].main,
      humidity: data.main.humidity,
      rainfall: data.rain?.['1h'] || 0,
      windSpeed: Math.round(data.wind.speed * 3.6),
      icon: mapWeatherIcon(data.weather[0].main),
      location: data.name,
    };
  } catch (error) {
    throw new Error('Failed to fetch weather data');
  }
}

function mapWeatherIcon(condition: string): string {
  const iconMap: Record<string, string> = {
    'Clear': 'sun',
    'Clouds': 'cloud',
    'Rain': 'cloud-rain',
    'Drizzle': 'cloud-drizzle',
    'Thunderstorm': 'cloud-lightning',
    'Snow': 'cloud-snow',
    'Mist': 'cloud-fog',
    'Fog': 'cloud-fog',
    'Haze': 'cloud-fog',
  };

  return iconMap[condition] || 'cloud';
}

export async function getWeatherByLocation(): Promise<WeatherData> {
  if (!OPENWEATHER_API_KEY || OPENWEATHER_API_KEY === 'YOUR_API_KEY_HERE') {
    throw new Error('OpenWeather API key not configured. Please add VITE_OPENWEATHER_API_KEY to your .env file. Get a free key at: https://openweathermap.org/api');
  }

  const coords = await getCurrentLocation();
  return await getWeatherData(coords);
}
