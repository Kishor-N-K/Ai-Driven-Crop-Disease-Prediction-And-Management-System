import { supabase } from '../lib/supabase';

export async function seedInitialAlerts() {
  const { data: existingAlerts } = await supabase
    .from('alerts')
    .select('id')
    .limit(1);

  if (existingAlerts && existingAlerts.length > 0) {
    return;
  }

  const sampleAlerts = [
    {
      title: 'Heavy Rainfall Expected',
      message: 'Meteorological department predicts heavy rainfall in the next 48 hours. Ensure proper drainage in fields and protect crops from waterlogging.',
      alert_type: 'weather',
      severity: 'warning',
      region: 'Karnataka',
      target_role: null,
      is_active: true,
    },
    {
      title: 'Pest Outbreak Alert',
      message: 'Increased armyworm activity reported in neighboring regions. Inspect crops regularly and apply preventive measures.',
      alert_type: 'pest',
      severity: 'critical',
      region: 'All Regions',
      target_role: 'farmer',
      is_active: true,
    },
    {
      title: 'Fungal Disease Warning',
      message: 'High humidity conditions favorable for fungal diseases. Consider applying protective fungicides to susceptible crops.',
      alert_type: 'disease',
      severity: 'warning',
      region: 'Coastal Areas',
      target_role: null,
      is_active: true,
    },
    {
      title: 'New Feature: Community Reports',
      message: 'You can now share disease observations with other farmers in your region through the Community tab!',
      alert_type: 'system',
      severity: 'info',
      region: null,
      target_role: null,
      is_active: true,
    },
  ];

  await supabase.from('alerts').insert(sampleAlerts);
}
