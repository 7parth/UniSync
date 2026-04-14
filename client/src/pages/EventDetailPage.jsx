import { useParams, useNavigate } from 'react-router-dom';
import TopBar from '../components/TopBar';
import BottomNav from '../components/BottomNav';
import Spinner from '../components/Spinner';
import ErrorMessage from '../components/ErrorMessage';
import useFetch from '../hooks/useFetch';
import { fetchEvent } from '../services/eventService';
import { useAuth } from '../context/AuthContext';

export default function EventDetailPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const { data: event, loading, error } = useFetch(() => fetchEvent(id), [id]);

  if (loading) return <div className="min-h-screen" style={{ background: '#fff5ec' }}><TopBar showBack /><Spinner /></div>;
  if (error) return <div className="min-h-screen p-6" style={{ background: '#fff5ec' }}><TopBar showBack /><ErrorMessage message={error} /></div>;
  if (!event) return null;

  const handleApply = () => {
    if (!user) return navigate('/login');
    navigate(`/events/${id}/register`);
  };

  const handleShare = async () => {
    const shareData = {
      title: event.title,
      text: `Check out "${event.title}" on UniSync!`,
      url: window.location.href,
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        // Fallback: copy link to clipboard
        await navigator.clipboard.writeText(window.location.href);
        alert('Link copied to clipboard!');
      }
    } catch {
      // User cancelled share or share failed — silently ignore
    }
  };

  return (
    <div className="min-h-screen pb-28" style={{ background: '#fff5ec' }}>
      <TopBar showBack />
      <main>
        {/* Hero */}
        <section className="relative h-[400px] w-full overflow-hidden">
          <img
            src={event.image || 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=1200&q=80'}
            alt={event.title}
            className="w-full h-full object-cover" />
          <div className="absolute inset-0 flex flex-col justify-end items-center p-8 pb-16 text-center"
            style={{ background: 'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.4) 30%, rgba(0,0,0,0.8) 100%)' }}>
            <div className="inline-block px-4 py-1.5 rounded-full border border-white/30 mb-6"
              style={{ background: 'rgba(137,77,0,0.3)', backdropFilter: 'blur(8px)' }}>
              <span className="text-white text-xs font-bold uppercase tracking-[0.2em]">{event.category}</span>
            </div>
            <h2 className="text-white text-4xl font-extrabold leading-tight tracking-tight mb-6 max-w-2xl"
              style={{ fontFamily: 'Plus Jakarta Sans' }}>{event.title}</h2>
            <div className="flex flex-col md:flex-row items-center gap-6 text-white/90">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[#fd9412]">calendar_today</span>
                <span className="text-sm font-bold">{new Date(event.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[#fd9412]">location_on</span>
                <span className="text-sm font-bold">{event.location}</span>
              </div>
            </div>
          </div>
        </section>

        {/* Content */}
        <div className="max-w-4xl mx-auto -mt-10 relative z-10 px-4">
          <div className="bg-white rounded-xl shadow-[0_20px_40px_0_rgba(68,41,0,0.08)] p-8 md:p-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
              {[
                { icon: 'schedule', label: 'Time', value: event.time },
                { icon: 'location_on', label: 'Venue', value: event.location },
                { icon: 'group', label: 'Capacity', value: `${event.registrations?.length ?? 0} / ${event.capacity}` },
              ].map(({ icon, label, value }) => (
                <div key={label} className="p-8 rounded-xl flex flex-col items-center justify-center text-center"
                  style={{ background: '#ffeedd', border: '1px solid rgba(137,77,0,0.05)' }}>
                  <span className="material-symbols-outlined text-[#894d00] text-4xl mb-4">{icon}</span>
                  <span className="text-[#442900] font-extrabold text-lg">{value}</span>
                  <span className="text-[#785525] text-sm mt-1">{label}</span>
                </div>
              ))}
            </div>

            <div className="space-y-6 text-center max-w-2xl mx-auto mb-12">
              <h3 className="text-3xl font-extrabold text-[#442900]" style={{ fontFamily: 'Plus Jakarta Sans' }}>About the Event</h3>
              <p className="text-[#785525] leading-relaxed text-lg">{event.description}</p>
            </div>

            {/* Tags */}
            {event.tags?.length > 0 && (
              <div className="flex flex-wrap gap-2 justify-center mb-12">
                {event.tags.map((tag) => (
                  <span key={tag} className="px-4 py-1.5 rounded-full text-xs font-bold text-[#894d00] uppercase tracking-wider"
                    style={{ background: '#ffeedd' }}>{tag}</span>
                ))}
              </div>
            )}

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 max-w-lg mx-auto">
              <button onClick={handleApply}
                disabled={event.status === 'sold_out'}
                className="w-full h-16 text-white rounded-full font-bold text-xl transition-all active:scale-95 disabled:opacity-50"
                style={{ background: 'linear-gradient(135deg, #894d00, #fd9412)', fontFamily: 'Plus Jakarta Sans' }}>
                {event.status === 'sold_out' ? 'Sold Out' : 'Register Now'}
              </button>
              <button onClick={handleShare}
                className="w-full h-16 rounded-full font-bold text-xl flex items-center justify-center gap-3 transition-colors hover:opacity-80 active:scale-95"
                style={{ background: '#ffddb6', color: '#442900' }}>
                <span className="material-symbols-outlined">share</span>
                Share
              </button>
            </div>
          </div>
        </div>
      </main>
      <BottomNav />
    </div>
  );
}
