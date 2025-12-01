import { useState } from 'react';
import { Mail, Lock, Phone, Fingerprint } from 'lucide-react';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { useToast } from '../components/Toast';
import { authService } from '../lib/auth';
import { useTranslation } from '../utils/translations';

interface LoginPageProps {
  onLoginSuccess: () => void;
  onNavigateToRegister: () => void;
}

export function LoginPage({ onLoginSuccess, onNavigateToRegister }: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const { showToast } = useToast();
  const { t } = useTranslation('en');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await authService.signIn(email, password);
      showToast('success', 'Login successful!');
      onLoginSuccess();
    } catch (error: any) {
      showToast('error', error.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      showToast('error', 'Please enter your email address');
      return;
    }

    setLoading(true);
    try {
      await authService.resetPassword(email);
      showToast('success', 'Password reset email sent!');
      setShowForgotPassword(false);
    } catch (error: any) {
      showToast('error', error.message || 'Failed to send reset email');
    } finally {
      setLoading(false);
    }
  };

  if (showForgotPassword) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-primary-50 to-white flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-primary-700 high-contrast-text">
              {t('forgot_password')}
            </h1>
            <p className="text-neutral-600 mt-2">Enter your email to reset password</p>
          </div>

          <form onSubmit={handleForgotPassword} className="space-y-4">
            <Input
              type="email"
              label={t('email')}
              placeholder="farmer@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              icon={<Mail size={20} />}
              required
            />

            <Button type="submit" fullWidth loading={loading}>
              Send Reset Link
            </Button>

            <Button
              type="button"
              variant="outline"
              fullWidth
              onClick={() => setShowForgotPassword(false)}
            >
              Back to Login
            </Button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary-50 to-white flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-primary-700 high-contrast-text mb-2">
            {t('app_name')}
          </h1>
          <p className="text-lg text-neutral-700 font-medium">{t('tagline')}</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4 mb-6">
          <Input
            type="email"
            label={t('email')}
            placeholder="farmer@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            icon={<Mail size={20} />}
            required
          />

          <Input
            type="password"
            label={t('password')}
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            icon={<Lock size={20} />}
            required
          />

          <button
            type="button"
            onClick={() => setShowForgotPassword(true)}
            className="text-sm text-primary-600 font-semibold hover:text-primary-700"
          >
            {t('forgot_password')}
          </button>

          <Button type="submit" fullWidth loading={loading}>
            {t('login')}
          </Button>
        </form>

        <div className="space-y-3 mb-6">
          <Button
            variant="outline"
            fullWidth
            disabled
            className="relative"
          >
            <Phone size={20} />
            {t('mobile_otp_login')}
            <span className="absolute top-0 right-0 bg-secondary-500 text-white text-xs px-2 py-1 rounded-bl-lg rounded-tr-lg">
              {t('coming_soon')}
            </span>
          </Button>

          <Button
            variant="outline"
            fullWidth
            disabled
            className="relative"
          >
            <Fingerprint size={20} />
            {t('biometric_login')}
            <span className="absolute top-0 right-0 bg-secondary-500 text-white text-xs px-2 py-1 rounded-bl-lg rounded-tr-lg">
              {t('coming_soon')}
            </span>
          </Button>
        </div>

        <div className="text-center">
          <p className="text-neutral-600">
            Don't have an account?{' '}
            <button
              onClick={onNavigateToRegister}
              className="text-primary-600 font-bold hover:text-primary-700"
            >
              {t('register')}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
