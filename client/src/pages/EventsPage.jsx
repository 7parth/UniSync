import { useState } from 'react';
import { Link } from 'react-router-dom';
import TopBar from '../components/TopBar';
import BottomNav from '../components/BottomNav';
import Spinner from '../components/Spinner';
import ErrorMessage from '../components/ErrorMessage';
import useFetch from '../hooks/useFetch';
import { fetchEvents, fetchMyRegistrations } from '../services/eventService';
import { useAuth } from '../context/AuthContext';

const CATEGORIES = ['all', 'Festival', 'Technology', 'Workshop', 'Arts'];

export default function EventsPage() {
  const { user } = useAuth();
  const [tab, setTab] = useState('all');
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  // Fetch all events or user's registrations depending on tab
  const { data: events, loading, error } = useFetch(
    () => tab === 'registered' && user
      ? fetchMyRegistrations()
      : fetchEvents({ category: activeCategory !== 'all' ? activeCategory : undefined, search: search || undefined }),
    [tab, activeCategory, search]
  );

  // For the "registered" tab, the API returns registration objects with populated event
  const displayEvents = tab === 'registered'
    ? (events?.map((reg) => reg.event).filter(Boolean) ?? [])
    : (events ?? []);

  const featured = tab === 'all' ? displayEvents.find((e) => e.isFeatured) : null;
  const rest = featured ? displayEvents.filter((e) => e._id !== featured._id) : displayEvents;

  return (
    <div className="min-h-screen pb-28" style={{ background: '#fff5ec' }}>
      <TopBar />
      <main className="max-w-5xl mx-auto px-6">
        <section className="py-8">
          <div className="flex flex-col gap-2 mb-8">
            <h2 className="text-4xl font-extrabold tracking-tight text-[#442900]"
              style={{ fontFamily: 'Plus Jakarta Sans' }}>Campus Events</h2>
            <p className="text-[#785525] font-medium">Discover what's happening at your campus today.</p>
          </div>

          {/* Tab toggle */}
          <div className="flex items-center gap-4 mb-6">
            <div className="flex p-1.5 rounded-full" style={{ background: '#ffeedd' }}>
              {['all', 'registered'].map((t) => (
                <button key={t} onClick={() => setTab(t)}
                  className="px-6 py-2.5 rounded-full font-bold text-sm transition-all active:scale-95"
                  style={tab === t
                    ? { background: 'linear-gradient(135deg, #784200, #fd9412)', color: '#fff' }
                    : { color: '#785525' }}>
                  {t === 'all' ? 'All Events' : 'My Registered Events'}
                </button>
              ))}
            </div>
          </div>

          {/* Search bar */}
          {tab === 'all' && (
            <div className="mb-6">
              <div className="relative max-w-md">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#894d00]">search</span>
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search events..."
                  className="w-full pl-12 pr-4 py-3.5 rounded-xl outline-none focus:ring-2 focus:ring-[#894d00]/20 transition-all text-[#442900] placeholder:text-[#96703d]/60"
                  style={{ background: '#ffeedd', border: 'none' }} />
              </div>
            </div>
          )}

          {/* Category filter pills */}
          {tab === 'all' && (
            <div className="flex flex-wrap gap-3 mb-10">
              {CATEGORIES.map((cat) => (
                <button key={cat} onClick={() => setActiveCategory(cat)}
                  className="px-5 py-2 rounded-full font-semibold text-sm transition-all active:scale-95"
                  style={activeCategory === cat
                    ? { background: 'linear-gradient(135deg, #784200, #fd9412)', color: '#fff' }
                    : { background: '#ffd6a5', color: '#442900' }}>
                  {cat === 'all' ? 'All' : cat}
                </button>
              ))}
            </div>
          )}

          {loading && <Spinner />}
          {error && <ErrorMessage message={error} />}

          {/* Empty state for registered tab */}
          {!loading && !error && tab === 'registered' && displayEvents.length === 0 && (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <span className="material-symbols-outlined text-6xl text-[#d2a56d] mb-4">event_busy</span>
              <h3 className="text-xl font-bold text-[#442900] mb-2" style={{ fontFamily: 'Plus Jakarta Sans' }}>
                {user ? 'No events registered yet' : 'Sign in to see your events'}
              </h3>
              <p className="text-[#785525] text-sm mb-6">Browse events and register for ones that interest you.</p>
              {!user && (
                <Link to="/login" className="text-white px-6 py-3 rounded-full font-bold text-sm"
                  style={{ background: 'linear-gradient(135deg, #784200, #fd9412)' }}>Sign In</Link>
              )}
            </div>
          )}

          {!loading && !error && displayEvents.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
              {/* Featured event card — only on "All" tab */}
              {featured && (
                <Link to={`/events/${featured._id}`}
                  className="md:col-span-8 group flex flex-col md:flex-row bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all">
                  <div className="md:w-2/5 h-64 md:h-full relative overflow-hidden">
                    <img
                      src={featured.image || 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=600&q=80'}
                      alt={featured.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                    <div className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider"
                      style={{ background: '#fd9412', color: '#482600' }}>Featured</div>
                  </div>
                  <div className="md:w-3/5 p-8 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 font-bold text-sm mb-3 text-[#894d00]">
                        <span className="material-symbols-outlined text-sm">calendar_today</span>
                        <span>{new Date(featured.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                      </div>
                      <h3 className="text-2xl font-extrabold text-[#442900] mb-3 group-hover:text-[#894d00] transition-colors"
                        style={{ fontFamily: 'Plus Jakarta Sans' }}>{featured.title}</h3>
                      <p className="text-[#785525] text-sm leading-relaxed mb-6 line-clamp-3">{featured.description}</p>
                    </div>
                    <div className="flex flex-wrap items-center gap-4 border-t pt-6" style={{ borderColor: '#ffeedd' }}>
                      <div className="flex items-center gap-1.5 text-[#785525] text-xs font-semibold">
                        <span className="material-symbols-outlined text-sm">schedule</span>
                        <span>{featured.time}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-[#785525] text-xs font-semibold">
                        <span className="material-symbols-outlined text-sm">location_on</span>
                        <span>{featured.location}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              )}

              {/* Sidebar CTA — only on "All" tab */}
              {tab === 'all' && (
                <div className="md:col-span-4 flex flex-col gap-6">
                  <div className="rounded-xl p-6 relative overflow-hidden" style={{ background: '#ffeedd' }}>
                    <div className="relative z-10">
                      <h4 className="font-bold text-lg text-[#442900] mb-2" style={{ fontFamily: 'Plus Jakarta Sans' }}>Explore Clubs</h4>
                      <p className="text-sm text-[#785525] mb-4">Join 200+ student-led organizations on campus.</p>
                      <Link to="/clubs" className="text-white text-xs font-bold px-4 py-2 rounded-full inline-block"
                        style={{ background: '#894d00' }}>Browse Clubs</Link>
                    </div>
                    <span className="material-symbols-outlined absolute -bottom-4 -right-4 text-[#894d00] opacity-10 text-8xl">groups</span>
                  </div>
                </div>
              )}

              {/* Event grid */}
              <div className={`${tab === 'all' ? 'md:col-span-12' : 'md:col-span-12'} grid grid-cols-1 md:grid-cols-2 gap-8`}>
                {rest.map((event) => (
                  <Link key={event._id} to={`/events/${event._id}`}
                    className="group bg-white rounded-xl overflow-hidden shadow-sm flex flex-col hover:shadow-md transition-all">
                    <div className="h-48 relative overflow-hidden">
                      <img
                        src={event.image || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80'}
                        alt={event.title}
                        className="w-full h-full object-cover transition-transform group-hover:scale-105" />
                      <div className="absolute bottom-4 left-4 flex gap-2">
                        {event.tags?.slice(0, 2).map((tag) => (
                          <span key={tag} className="px-3 py-1 rounded-full text-xs font-bold text-[#442900]"
                            style={{ background: 'rgba(255,255,255,0.85)' }}>{tag}</span>
                        ))}
                      </div>
                    </div>
                    <div className="p-8 flex-grow flex flex-col">
                      <div className="flex justify-between items-start mb-4">
                        <div className="px-3 py-4 rounded-xl flex flex-col items-center min-w-[60px]"
                          style={{ background: '#ffeedd' }}>
                          <span className="text-[10px] uppercase font-bold text-[#894d00] tracking-widest">
                            {new Date(event.date).toLocaleDateString('en-US', { month: 'short' })}
                          </span>
                          <span className="text-2xl font-extrabold text-[#442900] leading-none">
                            {new Date(event.date).getDate()}
                          </span>
                        </div>
                      </div>
                      <h3 className="text-xl font-extrabold text-[#442900] mb-2"
                        style={{ fontFamily: 'Plus Jakarta Sans' }}>{event.title}</h3>
                      <p className="text-[#785525] text-sm mb-6 line-clamp-2">{event.description}</p>
                      <div className="flex items-center justify-between border-t pt-4 mt-auto"
                        style={{ borderColor: '#ffeedd' }}>
                        <div className="flex items-center gap-1.5 text-[#785525] text-xs font-bold">
                          <span className="material-symbols-outlined text-sm">location_on</span>
                          <span>{event.location}</span>
                        </div>
                        <span className="text-[#894d00] text-xs font-extrabold uppercase tracking-wider">
                          {event.status === 'sold_out' ? 'Sold Out' : 'Register'}
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </section>
      </main>
      <BottomNav />
    </div>
  );
}
