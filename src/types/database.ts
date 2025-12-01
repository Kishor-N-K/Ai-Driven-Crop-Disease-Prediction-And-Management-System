export type UserRole = 'farmer' | 'agronomist' | 'admin';
export type LanguageCode = 'en' | 'hi' | 'te' | 'kn';
export type Severity = 'low' | 'medium' | 'high';
export type AlertType = 'weather' | 'pest' | 'disease' | 'system' | 'community';
export type AlertSeverity = 'info' | 'warning' | 'critical';
export type ReportStatus = 'pending' | 'verified' | 'resolved';

export interface Profile {
  id: string;
  email: string;
  full_name: string;
  role: UserRole;
  phone?: string;
  farm_name?: string;
  farm_size?: number;
  location?: string;
  language_preference: LanguageCode;
  created_at: string;
  updated_at: string;
}

export interface DiseaseDetection {
  id: string;
  user_id: string;
  image_url: string;
  disease_name: string;
  confidence_score: number;
  crop_type?: string;
  severity: Severity;
  location?: string;
  bounding_box?: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  created_at: string;
}

export interface Treatment {
  id: string;
  detection_id: string;
  treatment_step: string;
  step_order: number;
  created_at: string;
}

export interface SensorReading {
  id: string;
  user_id: string;
  temperature: number;
  soil_moisture: number;
  ph_level: number;
  created_at: string;
}

export interface DiseaseReport {
  id: string;
  user_id: string;
  disease_type: string;
  crop_type: string;
  severity: Severity;
  location: string;
  description?: string;
  image_url?: string;
  status: ReportStatus;
  created_at: string;
  updated_at: string;
}

export interface Alert {
  id: string;
  title: string;
  message: string;
  alert_type: AlertType;
  severity: AlertSeverity;
  region?: string;
  target_role?: string;
  is_active: boolean;
  user_id?: string;
  is_custom: boolean;
  created_at: string;
  expires_at?: string;
}

export interface UserAlert {
  id: string;
  user_id: string;
  alert_id: string;
  is_read: boolean;
  read_at?: string;
  created_at: string;
}
