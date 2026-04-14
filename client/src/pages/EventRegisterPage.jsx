import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import TopBar from '../components/TopBar';
import ErrorMessage from '../components/ErrorMessage';
import { registerForEvent } from '../services/eventService';
import { useAuth } from '../context/AuthContext';

const DEPARTMENTS = ['Computer Science', 'Engineering', 'Fine Arts', 'Business School', 'Natural Sciences'];
const YEARS = ['1ST', '2ND', '3RD', '4TH'];

export default function EventRegisterPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    department: user?.department || 'Computer Science',
    year: user?.year || '1ST',
  });
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!agreed) return setError('Please agree to the terms');
    setError('');
    setLoading(true);
    try {
      const { data } = await registerForEvent(id, form);
      navigate(`/events/${id}/confirmation`, { state: { registration: data } });
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ background: '#fff5ec' }}>
      <TopBar showBack />
      <main className="flex-grow flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-xl bg-white rounded-xl shadow-[0_12px_24px_0_rgba(68,41,0,0.05)] overflow-hidden">
          <div className="p-8 md:p-12">
            <header className="mb-10">
              <h2 className="text-4xl font-extrabold text-[#442900] tracking-tight leading-none mb-4"
                style={{ fontFamily: 'Plus Jakarta Sans' }}>
                Event <br /><span className="text-[#eb8800]">Registration</span>
              </h2>
              <p className="text-[#785525] font-medium">Fill in your details to secure your spot.</p>
            </header>

            {error && <div className="mb-6"><ErrorMessage message={error} /></div>}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-bold text-[#442900] px-1">Full Name</label>
                  <input type="text" required value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full rounded-xl px-4 py-3.5 text-[#442900] outline-none focus:ring-2 focus:ring-[#894d00]/20 transition-all"
                    style={{ background: '#ffeedd', border: 'none' }} />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-bold text-[#442900] px-1">Email</label>
                  <input type="email" required value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full rounded-xl px-4 py-3.5 text-[#442900] outline-none focus:ring-2 focus:ring-[#894d00]/20 transition-all"
                    style={{ background: '#ffeedd', border: 'none' }} />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-bold text-[#442900] px-1">Department</label>
                  <select value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })}
                    className="w-full rounded-xl px-4 py-3.5 text-[#442900] outline-none focus:ring-2 focus:ring-[#894d00]/20 transition-all appearance-none"
                    style={{ background: '#ffeedd', border: 'none' }}>
                    {DEPARTMENTS.map((d) => <option key={d}>{d}</option>)}
                  </select>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-bold text-[#442900] px-1">Year</label>
                  <div className="grid grid-cols-4 gap-2">
                    {YEARS.map((y) => (
                      <button key={y} type="button" onClick={() => setForm({ ...form, year: y })}
                        className="py-3 rounded-xl font-bold text-xs transition-all"
                        style={{ background: form.year === y ? '#894d00' : '#ffeedd', color: form.year === y ? '#fff' : '#442900' }}>
                        {y}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-2">
                <input type="checkbox" id="terms" checked={agreed} onChange={(e) => setAgreed(e.target.checked)}
                  className="w-5 h-5 rounded mt-1 accent-[#894d00]" />
                <label htmlFor="terms" className="text-xs text-[#785525] font-medium leading-normal">
                  I agree to follow the university's code of conduct during the event and understand that this pass is non-transferable.
                </label>
              </div>

              <button type="submit" disabled={loading}
                className="w-full py-4 rounded-full text-white font-extrabold text-lg tracking-tight transition-all hover:scale-[1.02] active:scale-95 disabled:opacity-60"
                style={{ background: 'linear-gradient(135deg, #784200, #fd9412)', fontFamily: 'Plus Jakarta Sans', boxShadow: '0 12px 24px rgba(253,148,18,0.2)' }}>
                {loading ? 'Registering...' : 'Register for Event'}
              </button>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}
