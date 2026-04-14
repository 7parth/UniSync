import { useState } from 'react';
import { Link } from 'react-router-dom';
import TopBar from '../components/TopBar';
import BottomNav from '../components/BottomNav';
import Spinner from '../components/Spinner';
import ErrorMessage from '../components/ErrorMessage';
import useFetch from '../hooks/useFetch';
import { fetchClubs } from '../services/clubService';

const CATEGORIES = ['All Clubs', 'Technology', 'Creative Arts', 'Sports', 'Academic'];

export default function ClubsPage() {
  const [activeCategory, setActiveCategory] = useState('All Clubs');
  const [search, setSearch] = useState('');
  const { data: clubs, loading, error } = useFetch(() => fetchClubs(), []);

  const filtered = clubs?.filter((c) => {
    const matchCat = activeCategory === 'All Clubs' || c.category === activeCategory;
    const matchSearch = c.name.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  }) ?? [];

  return (
    <div className="min-h-screen pb-28" style={{ background: '#fff5ec' }}>
      <TopBar />
      <main className="max-w-7xl mx-auto px-6 mt-8">
        {/* Hero search */}
        <section className="mb-12">
          <div className="relative overflow-hidden rounded-xl p-8 md:p-12" style={{ background: '#ffeedd' }}>
            <div className="relative z-10 max-w-2xl">
              <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#894d00] mb-4"
                style={{ fontFamily: 'Plus Jakarta Sans' }}>Discover Your Tribe</h2>
              <p className="text-lg text-[#785525] mb-8 leading-relaxed">
                Join 200+ student-led organizations. From tech enthusiasts to fine arts, find where you belong.
              </p>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#894d00]">search</span>
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search clubs, societies, or interests..."
                  className="w-full pl-12 pr-4 py-4 rounded-xl outline-none focus:ring-2 focus:ring-[#894d00]/30 transition-all text-[#442900] placeholder:text-[#96703d]"
                  style={{ background: '#fff', border: 'none' }} />
              </div>
            </div>
            <div className="absolute -right-12 -bottom-12 w-64 h-64 rounded-full"
              style={{ background: 'rgba(253,148,18,0.08)', filter: 'blur(40px)' }} />
          </div>
        </section>

        {/* Category chips */}
        <div className="flex flex-wrap gap-3 mb-10">
          {CATEGORIES.map((cat) => (
            <button key={cat} onClick={() => setActiveCategory(cat)}
              className="px-6 py-2 rounded-full font-semibold text-sm transition-all"
              style={activeCategory === cat
                ? { background: 'linear-gradient(135deg, #784200, #fd9412)', color: '#fff' }
                : { background: '#ffd6a5', color: '#442900' }}>
              {cat}
            </button>
          ))}
        </div>

        {loading && <Spinner />}
        {error && <ErrorMessage message={error} />}

        {!loading && !error && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((club) => (
              <Link key={club._id} to={`/clubs/${club._id}`}
                className="group relative bg-white rounded-xl overflow-hidden flex flex-col shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="h-48 overflow-hidden relative">
                  <img
                    src={club.image || 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&q=80'}
                    alt={club.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute top-4 right-4 px-3 py-1 rounded-full flex items-center gap-1"
                    style={{ background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(8px)' }}>
                    <span className="material-symbols-outlined text-[#894d00]" style={{ fontSize: '16px' }}>groups</span>
                    <span className="text-xs font-bold text-[#442900]">{club.members?.length ?? 0}</span>
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-bold text-[#442900] mb-2"
                    style={{ fontFamily: 'Plus Jakarta Sans' }}>{club.name}</h3>
                  <p className="text-sm text-[#785525] mb-6 line-clamp-2">{club.description}</p>
                  <div className="mt-auto flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#96703d]">{club.category}</span>
                    <button className="px-5 py-2 text-white rounded-full font-bold text-sm hover:scale-105 active:scale-95 transition-all"
                      style={{ background: 'linear-gradient(135deg, #784200, #fd9412)' }}>
                      View Club
                    </button>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
      <BottomNav />
    </div>
  );
}
