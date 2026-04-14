import { useState } from 'react';
import { useParams } from 'react-router-dom';
import TopBar from '../components/TopBar';
import BottomNav from '../components/BottomNav';
import Spinner from '../components/Spinner';
import ErrorMessage from '../components/ErrorMessage';
import useFetch from '../hooks/useFetch';
import { fetchClub, joinClub, leaveClub } from '../services/clubService';
import { useAuth } from '../context/AuthContext';

export default function ClubDetailPage() {
  const { id } = useParams();
  const { user, refreshUser } = useAuth();
  const { data: club, loading, error } = useFetch(() => fetchClub(id), [id]);
  const [actionLoading, setActionLoading] = useState(false);
  const [actionMsg, setActionMsg] = useState('');

  const isMember = user?.clubs?.some((c) => (c._id || c) === id);

  const handleJoin = async () => {
    setActionLoading(true);
    setActionMsg('');
    try {
      await joinClub(id);
      await refreshUser();
      setActionMsg('Joined successfully!');
    } catch (err) {
      setActionMsg(err.response?.data?.message || 'Error joining club');
    } finally {
      setActionLoading(false);
    }
  };

  const handleLeave = async () => {
    setActionLoading(true);
    setActionMsg('');
    try {
      await leaveClub(id);
      await refreshUser();
      setActionMsg('Left club.');
    } catch (err) {
      setActionMsg(err.response?.data?.message || 'Error leaving club');
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) return <div style={{ background: '#fff5ec' }} className="min-h-screen"><TopBar showBack /><Spinner /></div>;
  if (error) return <div style={{ background: '#fff5ec' }} className="min-h-screen p-6"><TopBar showBack /><ErrorMessage message={error} /></div>;
  if (!club) return null;

  return (
    <div className="min-h-screen pb-28 overflow-x-hidden" style={{ background: '#fff5ec' }}>
      <TopBar showBack />
      <main className="max-w-screen-xl mx-auto px-4 md:px-8 space-y-8 mt-2">
        {/* Hero */}
        <section className="relative grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-7 order-2 md:order-1 space-y-4">
            <div className="inline-flex items-center px-4 py-1.5 rounded-full text-[#894d00] font-bold text-xs tracking-widest uppercase"
              style={{ background: '#ffd6a5' }}>
              {club.category}
            </div>
            <h2 className="text-5xl md:text-7xl font-extrabold tracking-tighter text-[#442900] leading-none"
              style={{ fontFamily: 'Plus Jakarta Sans' }}>{club.name}</h2>
            <div className="flex items-center gap-3">
              <span className="text-[#785525] font-semibold">{club.members?.length ?? 0} Active Members</span>
            </div>
            {actionMsg && (
              <p className="text-sm font-semibold text-[#894d00]">{actionMsg}</p>
            )}
            <div className="pt-4 flex flex-col sm:flex-row gap-4">
              {user ? (
                isMember ? (
                  <button onClick={handleLeave} disabled={actionLoading}
                    className="px-10 py-4 rounded-full font-bold text-lg transition-all active:scale-95 disabled:opacity-60"
                    style={{ background: '#ffd6a5', color: '#442900' }}>
                    {actionLoading ? 'Leaving...' : 'Leave Club'}
                  </button>
                ) : (
                  <button onClick={handleJoin} disabled={actionLoading}
                    className="text-white px-10 py-4 rounded-full font-bold text-lg transition-all active:scale-95 disabled:opacity-60 flex items-center gap-2"
                    style={{ background: 'linear-gradient(135deg, #784200, #fd9412)', fontFamily: 'Plus Jakarta Sans' }}>
                    {actionLoading ? 'Joining...' : 'Join Club'}
                    <span className="material-symbols-outlined">bolt</span>
                  </button>
                )
              ) : (
                <a href="/login" className="text-white px-10 py-4 rounded-full font-bold text-lg"
                  style={{ background: 'linear-gradient(135deg, #784200, #fd9412)' }}>
                  Sign in to Join
                </a>
              )}
            </div>
          </div>
          <div className="md:col-span-5 order-1 md:order-2">
            <div className="relative rounded-xl overflow-hidden shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500"
              style={{ aspectRatio: '4/5' }}>
              <img
                src={club.image || 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&q=80'}
                alt={club.name}
                className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0"
                style={{ background: 'linear-gradient(to top, rgba(137,77,0,0.6), transparent)' }} />
            </div>
          </div>
        </section>

        {/* About & Officers */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 rounded-xl p-8 space-y-6" style={{ background: '#ffeedd' }}>
            <h3 className="text-2xl font-bold flex items-center gap-2" style={{ fontFamily: 'Plus Jakarta Sans' }}>
              <span className="material-symbols-outlined text-[#894d00]">info</span> About
            </h3>
            <p className="text-lg leading-relaxed text-[#785525]">{club.description}</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4">
              {club.meetingDay && (
                <div className="bg-white p-4 rounded-xl">
                  <span className="material-symbols-outlined text-[#894d00] mb-2">event_available</span>
                  <div className="text-sm font-bold opacity-60 text-[#442900]">MEETS</div>
                  <div className="font-bold text-[#442900]">{club.meetingDay}</div>
                </div>
              )}
              {club.meetingLocation && (
                <div className="bg-white p-4 rounded-xl">
                  <span className="material-symbols-outlined text-[#894d00] mb-2">location_on</span>
                  <div className="text-sm font-bold opacity-60 text-[#442900]">LOCATION</div>
                  <div className="font-bold text-[#442900]">{club.meetingLocation}</div>
                </div>
              )}
            </div>
          </div>

          {club.officers?.length > 0 && (
            <div className="rounded-xl p-8" style={{ background: '#ffd6a5' }}>
              <h3 className="text-2xl font-bold mb-6" style={{ fontFamily: 'Plus Jakarta Sans' }}>Club Officers</h3>
              <div className="space-y-6">
                {club.officers.map((o, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-full flex items-center justify-center text-[#894d00] font-bold text-xl"
                      style={{ background: '#fff' }}>
                      {o.name?.[0] ?? '?'}
                    </div>
                    <div>
                      <div className="font-bold text-lg text-[#442900]">{o.name}</div>
                      <div className="text-sm text-[#894d00] font-semibold">{o.role}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* Upcoming meetings */}
        {club.upcomingMeetings?.length > 0 && (
          <section className="space-y-6">
            <h3 className="text-3xl font-extrabold tracking-tight text-[#442900]"
              style={{ fontFamily: 'Plus Jakarta Sans' }}>Upcoming Meetings</h3>
            <div className="space-y-4">
              {club.upcomingMeetings.map((m, i) => (
                <div key={i} className="group bg-white p-6 rounded-xl flex flex-col md:flex-row md:items-center gap-6 transition-all hover:bg-[#ffeedd]">
                  <div className="flex flex-col items-center justify-center w-16 h-16 rounded-xl shrink-0 text-white"
                    style={{ background: '#fd9412' }}>
                    <span className="text-xs font-bold uppercase">
                      {new Date(m.date).toLocaleDateString('en-US', { month: 'short' })}
                    </span>
                    <span className="text-2xl font-black">{new Date(m.date).getDate()}</span>
                  </div>
                  <div className="flex-grow space-y-1">
                    <h4 className="text-xl font-bold text-[#442900] group-hover:text-[#894d00] transition-colors">{m.title}</h4>
                    <div className="flex flex-wrap gap-x-6 gap-y-2 text-[#785525] font-medium text-sm">
                      <span className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-xs">schedule</span> {m.time}
                      </span>
                      <span className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-xs">location_on</span> {m.location}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
      <BottomNav />
    </div>
  );
}
