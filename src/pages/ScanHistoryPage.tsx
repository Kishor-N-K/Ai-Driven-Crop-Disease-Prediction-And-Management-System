import { useState, useEffect } from 'react';
import { History, Clock, TrendingUp, Trash2 } from 'lucide-react';
import { Card } from '../components/Card';
import { useTranslation } from '../utils/translations';
import { supabase } from '../lib/supabase';
import type { LanguageCode, DiseaseDetection, Treatment } from '../types/database';

interface ScanHistoryPageProps {
  userId: string;
  language: LanguageCode;
  initialScanId?: string;
}

interface DetectionWithTreatments extends DiseaseDetection {
  treatments?: Treatment[];
}

export function ScanHistoryPage({ userId, language, initialScanId }: ScanHistoryPageProps) {
  const { t } = useTranslation(language);
  const [scans, setScans] = useState<DetectionWithTreatments[]>([]);
  const [selectedScan, setSelectedScan] = useState<DetectionWithTreatments | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadScans();
  }, [userId]);

  useEffect(() => {
    if (initialScanId && scans.length > 0) {
      const scan = scans.find(s => s.id === initialScanId);
      if (scan) {
        handleScanClick(scan);
      }
    }
  }, [initialScanId, scans]);

  const loadScans = async () => {
    const { data } = await supabase
      .from('disease_detections')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (data) setScans(data);
    setLoading(false);
  };

  const loadTreatments = async (detectionId: string) => {
    const { data } = await supabase
      .from('treatments')
      .select('*')
      .eq('detection_id', detectionId)
      .order('step_order');

    return data || [];
  };

  const handleScanClick = async (scan: DiseaseDetection) => {
    const treatments = await loadTreatments(scan.id);
    setSelectedScan({ ...scan, treatments });
  };

  const handleDeleteScan = async (scanId: string, e?: React.MouseEvent) => {
    if (e) {
      e.stopPropagation();
    }

    if (!confirm('Are you sure you want to delete this scan? This action cannot be undone.')) {
      return;
    }

    const { error } = await supabase
      .from('disease_detections')
      .delete()
      .eq('id', scanId)
      .eq('user_id', userId);

    if (!error) {
      setScans(scans.filter((s) => s.id !== scanId));
      if (selectedScan?.id === scanId) {
        setSelectedScan(null);
      }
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

  if (loading) {
    return (
      <div className="pb-20 px-4 pt-4">
        <h1 className="text-2xl font-bold text-neutral-900 high-contrast-text mb-6">
          {t('scan_history')}
        </h1>
        <Card>
          <p className="text-center text-neutral-500 py-8">Loading scan history...</p>
        </Card>
      </div>
    );
  }

  if (selectedScan) {
    return (
      <div className="pb-20 px-4 pt-4">
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={() => setSelectedScan(null)}
            className="text-primary-600 font-semibold"
          >
            ← Back to History
          </button>
          <button
            onClick={() => handleDeleteScan(selectedScan.id)}
            className="text-danger hover:text-danger-dark transition-colors p-2"
            title="Delete scan"
          >
            <Trash2 size={20} />
          </button>
        </div>

        <Card className="mb-4">
          <img
            src={selectedScan.image_url}
            alt="Scan"
            className="w-full rounded-lg mb-4"
          />

          <h2 className="text-xl font-bold text-neutral-900 mb-2">
            {selectedScan.disease_name}
          </h2>

          <div className="flex gap-4 mb-4">
            <div className="flex-1">
              <p className="text-sm text-neutral-600">{t('confidence')}</p>
              <p className="text-2xl font-bold text-primary-600">
                {selectedScan.confidence_score}%
              </p>
            </div>
            <div className="flex-1">
              <p className="text-sm text-neutral-600">{t('severity')}</p>
              <span
                className={`inline-block px-3 py-1 rounded-full text-sm font-bold ${getSeverityColor(
                  selectedScan.severity
                )}`}
              >
                {selectedScan.severity.toUpperCase()}
              </span>
            </div>
          </div>

          {selectedScan.crop_type && (
            <p className="text-sm text-neutral-600 mb-2">
              <strong>Crop:</strong> {selectedScan.crop_type}
            </p>
          )}

          <p className="text-xs text-neutral-500">
            Scanned on {new Date(selectedScan.created_at).toLocaleDateString('en-US', {
              month: 'long',
              day: 'numeric',
              year: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
            })}
          </p>
        </Card>

        {selectedScan.treatments && selectedScan.treatments.length > 0 && (
          <Card>
            <h3 className="font-bold text-neutral-900 mb-3">
              {t('recommended_treatments')}
            </h3>
            <div className="space-y-3">
              {selectedScan.treatments.map((treatment, index) => (
                <div key={treatment.id} className="flex gap-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-primary-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                    {index + 1}
                  </div>
                  <p className="text-neutral-700 flex-1">{treatment.treatment_step}</p>
                </div>
              ))}
            </div>
          </Card>
        )}
      </div>
    );
  }

  return (
    <div className="pb-20 px-4 pt-4">
      <h1 className="text-2xl font-bold text-neutral-900 high-contrast-text mb-2">
        {t('scan_history')}
      </h1>
      <p className="text-sm text-neutral-600 mb-6">
        View all your previous crop disease scans
      </p>

      {scans.length === 0 ? (
        <Card>
          <div className="text-center py-12">
            <History className="mx-auto text-neutral-300 mb-4" size={64} />
            <p className="text-neutral-500 font-medium">{t('no_scans')}</p>
            <p className="text-sm text-neutral-400 mt-2">
              Scan your first crop to see results here
            </p>
          </div>
        </Card>
      ) : (
        <>
          <Card className="mb-4 bg-primary-50">
            <div className="flex items-center gap-3">
              <TrendingUp className="text-primary-600" size={32} />
              <div>
                <p className="text-2xl font-bold text-primary-700">{scans.length}</p>
                <p className="text-sm text-neutral-600">Total Scans</p>
              </div>
            </div>
          </Card>

          <div className="space-y-3">
            {scans.map((scan) => (
              <Card key={scan.id} onClick={() => handleScanClick(scan)}>
                <div className="flex items-center gap-3">
                  <img
                    src={scan.image_url}
                    alt="Crop scan"
                    className="w-20 h-20 rounded-lg object-cover flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-neutral-900 truncate">
                      {scan.disease_name}
                    </h3>
                    <p className="text-sm text-neutral-600 mt-1">
                      {t('confidence')}: {scan.confidence_score}%
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <span
                        className={`text-xs font-bold px-2 py-1 rounded ${getSeverityColor(
                          scan.severity
                        )}`}
                      >
                        {scan.severity.toUpperCase()}
                      </span>
                      <span className="text-xs text-neutral-500 flex items-center gap-1">
                        <Clock size={12} />
                        {new Date(scan.created_at).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                        })}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={(e) => handleDeleteScan(scan.id, e)}
                    className="text-neutral-400 hover:text-danger transition-colors p-2 flex-shrink-0"
                    title="Delete scan"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </Card>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
