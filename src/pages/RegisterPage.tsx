import { useState } from 'react';
import { Mail, Lock, User, MapPin, Phone, Home as HomeIcon, Briefcase } from 'lucide-react';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { useToast } from '../components/Toast';
import { authService } from '../lib/auth';
import { useTranslation } from '../utils/translations';
import type { UserRole } from '../types/database';

interface RegisterPageProps {
  onRegisterSuccess: () => void;
  onNavigateToLogin: () => void;
}

export function RegisterPage({ onRegisterSuccess, onNavigateToLogin }: RegisterPageProps) {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    fullName: '',
    farmName: '',
    farmSize: '',
    location: '',
    phone: '',
    role: 'farmer' as UserRole,
  });
  const [loading, setLoading] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(0);
  const { showToast } = useToast();
  const { t } = useTranslation('en');

  const calculatePasswordStrength = (password: string) => {
    let strength = 0;
    if (password.length >= 8) strength++;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
    if (/\d/.test(password)) strength++;
    if (/[^a-zA-Z0-9]/.test(password)) strength++;
    return strength;
  };

  const handlePasswordChange = (password: string) => {
    setFormData({ ...formData, password });
    setPasswordStrength(calculatePasswordStrength(password));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      showToast('error', 'Passwords do not match');
      return;
    }

    if (passwordStrength < 2) {
      showToast('error', 'Please use a stronger password');
      return;
    }

    setLoading(true);

    try {
      await authService.signUp({
        email: formData.email,
        password: formData.password,
        fullName: formData.fullName,
        farmName: formData.farmName || undefined,
        farmSize: formData.farmSize ? parseFloat(formData.farmSize) : undefined,
        location: formData.location || undefined,
        phone: formData.phone || undefined,
        role: formData.role,
      });

      showToast('success', 'Registration successful!');
      onRegisterSuccess();
    } catch (error: any) {
      showToast('error', error.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const strengthColors = ['bg-danger', 'bg-warning', 'bg-info', 'bg-success'];
  const strengthLabels = ['Weak', 'Fair', 'Good', 'Strong'];

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary-50 to-white p-4 pb-8">
      <div className="w-full max-w-md mx-auto pt-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-primary-700 high-contrast-text mb-2">
            {t('register')}
          </h1>
          <p className="text-neutral-600">Create your AgriSure account</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            type="text"
            label={t('full_name')}
            placeholder="John Farmer"
            value={formData.fullName}
            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
            icon={<User size={20} />}
            required
          />

          <Input
            type="email"
            label={t('email')}
            placeholder="farmer@example.com"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            icon={<Mail size={20} />}
            required
          />

          <div>
            <label className="block text-sm font-semibold text-neutral-800 mb-2 high-contrast-text">
              <Briefcase className="inline mr-2" size={16} />
              Select Your Role
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(['farmer', 'agronomist', 'admin'] as UserRole[]).map((role) => (
                <button
                  key={role}
                  type="button"
                  onClick={() => setFormData({ ...formData, role })}
                  className={`py-3 px-2 rounded-lg font-semibold text-sm transition-all border-3 ${
                    formData.role === role
                      ? 'bg-primary-600 text-white border-primary-600'
                      : 'bg-white text-neutral-700 border-neutral-300 hover:border-primary-300'
                  }`}
                >
                  {role.charAt(0).toUpperCase() + role.slice(1)}
                </button>
              ))}
            </div>
            <p className="text-xs text-neutral-600 mt-2">
              Choose Farmer if you're a farm owner, Agronomist for agricultural experts, or Admin for system management
            </p>
          </div>

          <Input
            type="tel"
            label={t('phone')}
            placeholder="+91 98765 43210"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            icon={<Phone size={20} />}
          />

          <Input
            type="text"
            label={t('farm_name')}
            placeholder="Green Valley Farm"
            value={formData.farmName}
            onChange={(e) => setFormData({ ...formData, farmName: e.target.value })}
            icon={<HomeIcon size={20} />}
          />

          <Input
            type="number"
            label={t('farm_size')}
            placeholder="10"
            value={formData.farmSize}
            onChange={(e) => setFormData({ ...formData, farmSize: e.target.value })}
            step="0.1"
          />

          <Input
            type="text"
            label={t('location')}
            placeholder="Karnataka, India"
            value={formData.location}
            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
            icon={<MapPin size={20} />}
          />

          <div>
            <Input
              type="password"
              label={t('password')}
              placeholder="••••••••"
              value={formData.password}
              onChange={(e) => handlePasswordChange(e.target.value)}
              icon={<Lock size={20} />}
              required
            />
            {formData.password && (
              <div className="mt-2">
                <div className="flex gap-1 mb-1">
                  {[0, 1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className={`h-2 flex-1 rounded ${
                        i < passwordStrength ? strengthColors[passwordStrength - 1] : 'bg-neutral-200'
                      }`}
                    />
                  ))}
                </div>
                <p className="text-xs text-neutral-600">
                  Password strength: {strengthLabels[passwordStrength - 1] || 'Too weak'}
                </p>
              </div>
            )}
          </div>

          <Input
            type="password"
            label="Confirm Password"
            placeholder="••••••••"
            value={formData.confirmPassword}
            onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
            icon={<Lock size={20} />}
            required
          />

          <Button type="submit" fullWidth loading={loading} className="mt-6">
            {t('register')}
          </Button>
        </form>

        <div className="text-center mt-6">
          <p className="text-neutral-600">
            Already have an account?{' '}
            <button
              onClick={onNavigateToLogin}
              className="text-primary-600 font-bold hover:text-primary-700"
            >
              {t('login')}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
