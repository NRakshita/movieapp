import { useMemo, useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { login } from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import Toast from '../components/Toast';

function validate(values) {
  const errors = {};
  if (!values.identifier.trim()) errors.identifier = 'Username or Email is required';
  if (!values.password) errors.password = 'Password is required';
  return errors;
}

export default function Login() {
  const navigate = useNavigate();
  const { user, login: setAuthUser } = useAuth();
  const [values, setValues] = useState({ identifier: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState(null);
  const errors = useMemo(() => validate(values), [values]);

  // Redirect if already logged in
  useEffect(() => {
    if (user && !submitting) {
      navigate('/home', { replace: true });
    }
  }, [user, navigate, submitting]);

  async function onSubmit(e) {
    e.preventDefault();
    setToast(null);

    const currentErrors = validate(values);
    if (Object.keys(currentErrors).length > 0) return;

    setSubmitting(true);
    try {
      const res = await login({
        identifier: values.identifier,
        password: values.password,
      });
      setAuthUser(res.user);
      setToast({ message: 'Login successful', type: 'success' });
      setTimeout(() => {
        navigate('/home', { replace: true });
      }, 500);
    } catch (err) {
      console.error('Login error:', err);
      let msg = 'Login failed';
      
      if (err.response) {
        // Server responded with error
        msg = err.response.data?.message || err.response.data?.error || 'Login failed';
      } else if (err.request) {
        // Request made but no response (network error)
        msg = 'Cannot connect to server. Please check if the backend is running.';
      } else {
        // Something else happened
        msg = err.message || 'Login failed';
      }
      
      setToast({ message: msg, type: 'error' });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10 bg-gradient-to-br from-neutral-950 via-neutral-900 to-neutral-950">
      <div className="w-full max-w-[420px]">
        <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-8 shadow-xl">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-semibold text-white mb-2">Welcome back</h1>
            <p className="text-sm text-white/60">Sign in to continue</p>
          </div>

          <form className="space-y-5" onSubmit={onSubmit}>
            <div>
              <label className="block text-sm font-medium text-white/90 mb-1.5">
                Username or Email
              </label>
              <input
                value={values.identifier}
                onChange={(e) => setValues((v) => ({ ...v, identifier: e.target.value }))}
                className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-white placeholder-white/40 outline-none transition-all focus:border-white/30 focus:bg-white/10"
                placeholder="username or email@example.com"
                autoComplete="username"
              />
              {errors.identifier && (
                <p className="mt-1.5 text-xs text-red-400">{errors.identifier}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-white/90 mb-1.5">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={values.password}
                  onChange={(e) => setValues((v) => ({ ...v, password: e.target.value }))}
                  className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 pr-10 text-white placeholder-white/40 outline-none transition-all focus:border-white/30 focus:bg-white/10"
                  placeholder="••••••••"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/50 hover:text-white/80 transition-colors"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.29 3.29m0 0A9.966 9.966 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
                      />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                      />
                    </svg>
                  )}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1.5 text-xs text-red-400">{errors.password}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={submitting || Object.keys(errors).length > 0}
              className="w-full rounded-lg bg-white text-black px-4 py-2.5 font-semibold transition-all hover:bg-white/90 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]"
            >
              {submitting ? 'Signing in…' : 'Log in'}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-white/60">
            Don't have an account?{' '}
            <Link
              to="/signup"
              className="text-white font-medium hover:text-white/80 transition-colors underline underline-offset-2"
            >
              Sign up
            </Link>
          </p>
        </div>
      </div>
      {toast && (
        <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />
      )}
    </div>
  );
}

