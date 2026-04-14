import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ErrorMessage from '../components/ErrorMessage';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(form.email, form.password);
      navigate('/events');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden"
      style={{ background: '#fff5ec' }}>
      <div className="fixed top-[10%] -left-20 w-64 h-64 rounded-full -z-10"
        style={{ background: 'rgba(253,148,18,0.08)', filter: 'blur(80px)' }} />
      <div className="fixed bottom-[10%] -right-20 w-80 h-80 rounded-full -z-10"
        style={{ background: 'rgba(254,219,66,0.15)', filter: 'blur(100px)' }} />

      <main className="w-full max-w-md flex flex-col gap-8">
        {/* Logo */}
        <div className="flex flex-col items-center text-center gap-3">
          <div className="w-16 h-16 rounded-3xl flex items-center justify-center shadow-2xl rotate-3"
            style={{ background: 'linear-gradient(135deg, #784200, #fd9412)' }}>
            <span className="material-symbols-outlined text-white text-4xl filled-icon">sync</span>
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-[#894d00] mt-4"
            style={{ fontFamily: 'Plus Jakarta Sans' }}>UniSync</h1>
          <p className="text-[#785525] font-medium">Your campus life, perfectly synchronized.</p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-[2rem] p-8 shadow-[0_12px_40px_0_rgba(68,41,0,0.08)]">
          <div className="flex flex-col gap-6">
            <div>
              <h2 className="text-2xl font-bold text-[#442900]" style={{ fontFamily: 'Plus Jakarta Sans' }}>Sign in</h2>
              <p className="text-[#785525] text-sm mt-1">Welcome back! Please enter your details.</p>
            </div>

            {error && <ErrorMessage message={error} />}

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-bold text-[#442900] ml-1">Email</label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#96703d]">alternate_email</span>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="alex@university.edu"
                    className="w-full rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-[#894d00]/20 transition-all placeholder:text-[#96703d]/60 text-[#442900]"
                    style={{ background: '#ffeedd', border: 'none' }}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-center ml-1">
                  <label className="text-sm font-bold text-[#442900]">Password</label>
                  <button type="button" onClick={() => alert('Password reset is not yet available. Please contact your administrator.')} className="text-xs font-bold text-[#eb8800] hover:text-[#894d00]">Forgot Password?</button>
                </div>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#96703d]">lock</span>
                  <input
                    type={showPw ? 'text' : 'password'}
                    required
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    placeholder="••••••••••••"
                    className="w-full rounded-2xl py-4 pl-12 pr-12 outline-none focus:ring-2 focus:ring-[#894d00]/20 transition-all placeholder:text-[#96703d]/60 text-[#442900]"
                    style={{ background: '#ffeedd', border: 'none' }}
                  />
                  <button type="button" onClick={() => setShowPw(!showPw)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#96703d] hover:text-[#442900]">
                    <span className="material-symbols-outlined">{showPw ? 'visibility_off' : 'visibility'}</span>
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full text-white py-5 rounded-full font-bold text-lg transition-all hover:opacity-90 active:scale-[0.97] mt-2 disabled:opacity-60"
                style={{ background: 'linear-gradient(135deg, #784200, #fd9412)', fontFamily: 'Plus Jakarta Sans' }}>
                {loading ? 'Signing in...' : 'Sign In'}
              </button>
            </form>
          </div>
        </div>

        <p className="text-center text-[#785525] font-medium">
          Don't have an account?{' '}
          <Link to="/register" className="text-[#eb8800] font-bold hover:underline">Create Account</Link>
        </p>
      </main>
    </div>
  );
}
