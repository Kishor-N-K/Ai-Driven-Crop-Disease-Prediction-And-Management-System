import { useState, useEffect } from 'react';
import { Users, MapPin, AlertCircle, Plus } from 'lucide-react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { useToast } from '../components/Toast';
import { useTranslation } from '../utils/translations';
import { supabase } from '../lib/supabase';
import { CROP_TYPES } from '../utils/mockData';
import type { LanguageCode, DiseaseReport, Severity } from '../types/database';

interface CommunityPageProps {
  userId: string;
  language: LanguageCode;
}

export function CommunityPage({ userId, language }: CommunityPageProps) {
  const { t } = useTranslation(language);
  const { showToast } = useToast();
  const [reports, setReports] = useState<DiseaseReport[]>([]);
  const [showReportForm, setShowReportForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    diseaseType: '',
    cropType: '',
    severity: 'medium' as Severity,
    location: '',
    description: '',
  });

  useEffect(() => {
    loadReports();
  }, []);

  const loadReports = async () => {
    const { data } = await supabase
      .from('disease_reports')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(20);

    if (data) setReports(data);
  };

  const handleSubmitReport = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await supabase.from('disease_reports').insert({
        user_id: userId,
        disease_type: formData.diseaseType,
        crop_type: formData.cropType,
        severity: formData.severity,
        location: formData.location,
        description: formData.description,
        status: 'pending',
      });

      showToast('success', 'Disease report submitted successfully!');
      setShowReportForm(false);
      setFormData({
        diseaseType: '',
        cropType: '',
        severity: 'medium',
        location: '',
        description: '',
      });
      loadReports();
    } catch (error) {
      showToast('error', 'Failed to submit report');
    } finally {
      setLoading(false);
    }
  };

  const getSeverityColor = (severity: Severity) => {
    switch (severity) {
      case 'high':
        return 'bg-danger text-white';
      case 'medium':
        return 'bg-warning text-white';
      case 'low':
        return 'bg-success text-white';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'verified':
        return 'bg-success-light text-success-dark';
      case 'resolved':
        return 'bg-neutral-200 text-neutral-700';
      default:
        return 'bg-warning-light text-warning-dark';
    }
  };

  if (showReportForm) {
    return (
      <div className="pb-20 px-4 pt-4">
        <h1 className="text-2xl font-bold text-neutral-900 high-contrast-text mb-6">
          {t('report_disease')}
        </h1>

        <form onSubmit={handleSubmitReport} className="space-y-4">
          <Input
            label={t('disease_type')}
            placeholder="e.g., Early Blight, Powdery Mildew"
            value={formData.diseaseType}
            onChange={(e) => setFormData({ ...formData, diseaseType: e.target.value })}
            required
          />

          <div>
            <label className="block text-sm font-semibold text-neutral-800 mb-2">
              {t('crop_type')}
            </label>
            <select
              value={formData.cropType}
              onChange={(e) => setFormData({ ...formData, cropType: e.target.value })}
              className="w-full px-4 py-3 min-h-[48px] text-base border-3 border-neutral-300 rounded-lg focus:outline-none focus:border-primary-600 focus:ring-2 focus:ring-primary-200"
              required
            >
              <option value="">Select crop type</option>
              {CROP_TYPES.map((crop) => (
                <option key={crop} value={crop}>
                  {crop}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-neutral-800 mb-2">
              {t('severity')}
            </label>
            <div className="flex gap-2">
              {(['low', 'medium', 'high'] as Severity[]).map((level) => (
                <button
                  key={level}
                  type="button"
                  onClick={() => setFormData({ ...formData, severity: level })}
                  className={`flex-1 py-3 rounded-lg font-semibold transition-all ${
                    formData.severity === level
                      ? getSeverityColor(level)
                      : 'bg-neutral-100 text-neutral-700'
                  }`}
                >
                  {level.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          <Input
            label={t('location')}
            placeholder="Village, District, State"
            value={formData.location}
            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
            icon={<MapPin size={20} />}
            required
          />

          <div>
            <label className="block text-sm font-semibold text-neutral-800 mb-2">
              {t('description')}
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-4 py-3 min-h-[120px] text-base border-3 border-neutral-300 rounded-lg focus:outline-none focus:border-primary-600 focus:ring-2 focus:ring-primary-200"
              placeholder="Describe the symptoms and affected area..."
            />
          </div>

          <div className="flex gap-3">
            <Button
              type="button"
              variant="outline"
              fullWidth
              onClick={() => setShowReportForm(false)}
            >
              Cancel
            </Button>
            <Button type="submit" fullWidth loading={loading}>
              {t('submit_report')}
            </Button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="pb-20 px-4 pt-4">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900 high-contrast-text">
            {t('community')}
          </h1>
          <p className="text-sm text-neutral-600 mt-1">Disease reports from farmers</p>
        </div>
      </div>

      <Button
        variant="primary"
        fullWidth
        className="mb-6"
        onClick={() => setShowReportForm(true)}
      >
        <Plus size={20} />
        {t('report_disease')}
      </Button>

      {reports.length === 0 ? (
        <Card>
          <div className="text-center py-12">
            <Users className="mx-auto text-neutral-300 mb-4" size={64} />
            <p className="text-neutral-500 font-medium">No disease reports yet</p>
          </div>
        </Card>
      ) : (
        <div className="space-y-3">
          {reports.map((report) => (
            <Card key={report.id}>
              <div className="flex items-start gap-3 mb-3">
                <AlertCircle className="text-warning flex-shrink-0" size={24} />
                <div className="flex-1">
                  <h3 className="font-bold text-neutral-900">{report.disease_type}</h3>
                  <p className="text-sm text-neutral-600 mt-1">{report.crop_type}</p>
                </div>
                <span className={`text-xs font-bold px-2 py-1 rounded ${getSeverityColor(report.severity)}`}>
                  {report.severity.toUpperCase()}
                </span>
              </div>

              {report.description && (
                <p className="text-sm text-neutral-700 mb-3">{report.description}</p>
              )}

              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-1 text-neutral-600">
                  <MapPin size={12} />
                  <span>{report.location}</span>
                </div>
                <span className={`px-2 py-1 rounded font-semibold ${getStatusColor(report.status)}`}>
                  {report.status.toUpperCase()}
                </span>
              </div>

              <p className="text-xs text-neutral-500 mt-2">
                {new Date(report.created_at).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </p>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
