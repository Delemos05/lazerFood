import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useAuth } from '../hooks/useAuth';
import { useLanguage } from '../contexts/LanguageContext';
import { ArrowRight, Eye, EyeOff, Mail, Lock, User } from 'lucide-react';

export default function LoginScreen() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const { login } = useAuth();
  const { t } = useLanguage();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      if (isLogin) {
        // Login
        const success = await login(email, password);
        if (!success) {
          setError(t('invalidCredentials'));
        }
      } else {
        // Register (for demo, just switch to login)
        setError(t('demoAccount') + ' marcos@gmail.com / 12345678');
        setTimeout(() => {
          setIsLogin(true);
          setError('');
        }, 2000);
      }
    } catch (err) {
      setError(t('errorOccurred'));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-background flex items-center justify-center p-6 z-50">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="glass-morphism rounded-3xl p-8 border border-white/10">
          {/* Logo */}
          <div className="text-center mb-8">
            <h1 className="font-headline font-black text-3xl text-primary-neon uppercase tracking-tighter mb-2">
              LAZERFOOD
            </h1>
            <p className="text-on-surface-variant text-sm">
              {isLogin ? t('welcomeBack') : t('createAccount')}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" size={18} />
                <input
                  type="text"
                  placeholder="Nome completo"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-surface-high border border-white/5 rounded-full py-3 pl-10 pr-4 text-sm placeholder:text-on-surface-variant focus:outline-none focus:ring-0 focus:border-primary-neon transition-colors"
                  required={!isLogin}
                />
              </div>
            )}

            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" size={18} />
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-surface-high border border-white/5 rounded-full py-3 pl-10 pr-4 text-sm placeholder:text-on-surface-variant focus:outline-none focus:ring-0 focus:border-primary-neon transition-colors"
                required
              />
            </div>

            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" size={18} />
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Senha"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-surface-high border border-white/5 rounded-full py-3 pl-10 pr-12 text-sm placeholder:text-on-surface-variant focus:outline-none focus:ring-0 focus:border-primary-neon transition-colors"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-primary transition-colors"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {error && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-red-500 text-xs text-center py-2"
              >
                {error}
              </motion.div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 bg-primary-neon text-black font-black rounded-full uppercase tracking-widest text-sm hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  {isLogin ? 'Entrar' : 'Cadastrar'}
                  <ArrowRight size={16} />
                </>
              )}
            </button>
          </form>

          {/* Demo Info */}
          <div className="mt-6 p-3 bg-surface-container-low/30 rounded-xl border border-white/5">
            <p className="text-xs text-on-surface-variant text-center">
              <strong>{t('demoAccount')}</strong><br />
              Email: marcos@gmail.com<br />
              Senha: 12345678
            </p>
          </div>

          {/* Toggle */}
          <div className="mt-6 text-center">
            <button
              onClick={() => {
                setIsLogin(!isLogin);
                setError('');
              }}
              className="text-primary-neon text-sm hover:opacity-80 transition-opacity"
            >
              {isLogin ? t('noAccount') : t('hasAccount')}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
