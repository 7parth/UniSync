import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const sidebarLinks = [
  { to: '/events', icon: 'calendar_month', label: 'Events' },
  { to: '/clubs', icon: 'groups', label: 'Clubs' },
  { to: '/profile', icon: 'person', label: 'Profile' },
];

export default function TopBar({ showBack = false }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setSidebarOpen(false);
    navigate('/login');
  };

  return (
    <>
      <header className="w-full top-0 sticky z-40 flex items-center justify-between px-6 py-4"
        style={{ background: '#fff5ec' }}>
        <div className="flex items-center gap-4">
          {showBack ? (
            <button onClick={() => navigate(-1)} className="text-[#894d00] hover:opacity-80 p-2 rounded-full transition-colors">
              <span className="material-symbols-outlined">arrow_back</span>
            </button>
          ) : (
            <button onClick={() => setSidebarOpen(true)} className="text-[#894d00] hover:opacity-80 p-2 rounded-full transition-colors">
              <span className="material-symbols-outlined">menu</span>
            </button>
          )}
          <Link to="/" className="text-2xl font-extrabold text-[#894d00] tracking-tight" style={{ fontFamily: 'Plus Jakarta Sans' }}>
            UniSync
          </Link>
        </div>
        <Link to="/profile">
          <div className="w-10 h-10 rounded-full bg-[#ffd6a5] overflow-hidden border-2 border-[#fd9412] flex items-center justify-center">
            {user?.avatar ? (
              <img src={user.avatar} alt="profile" className="w-full h-full object-cover" />
            ) : (
              <span className="material-symbols-outlined text-[#894d00]">person</span>
            )}
          </div>
        </Link>
      </header>

      {/* Sidebar overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex">
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />

          {/* Sidebar panel */}
          <aside className="relative w-72 max-w-[80vw] h-full flex flex-col shadow-2xl animate-slide-in"
            style={{ background: '#fff5ec' }}>
            {/* Sidebar header */}
            <div className="flex items-center justify-between p-6 border-b" style={{ borderColor: '#ffeedd' }}>
              <Link to="/" onClick={() => setSidebarOpen(false)}
                className="text-2xl font-extrabold text-[#894d00] tracking-tight" style={{ fontFamily: 'Plus Jakarta Sans' }}>
                UniSync
              </Link>
              <button onClick={() => setSidebarOpen(false)} className="text-[#894d00] p-2 rounded-full hover:bg-[#ffeedd] transition-colors">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            {/* User info */}
            {user && (
              <div className="p-6 border-b" style={{ borderColor: '#ffeedd' }}>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-[#fd9412] flex items-center justify-center"
                    style={{ background: '#ffd6a5' }}>
                    {user.avatar ? (
                      <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                    ) : (
                      <span className="material-symbols-outlined text-[#894d00]">person</span>
                    )}
                  </div>
                  <div className="overflow-hidden">
                    <p className="font-bold text-[#442900] truncate">{user.name}</p>
                    <p className="text-xs text-[#785525] truncate">{user.email}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation links */}
            <nav className="flex-1 p-4 space-y-1">
              {sidebarLinks.map(({ to, icon, label }) => (
                <NavLink
                  key={to}
                  to={to}
                  onClick={() => setSidebarOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-4 px-4 py-3.5 rounded-xl font-semibold transition-all ${
                      isActive
                        ? 'text-white'
                        : 'text-[#442900] hover:bg-[#ffeedd]'
                    }`
                  }
                  style={({ isActive }) =>
                    isActive ? { background: 'linear-gradient(135deg, #784200, #fd9412)' } : {}
                  }
                >
                  <span className="material-symbols-outlined">{icon}</span>
                  <span>{label}</span>
                </NavLink>
              ))}
            </nav>

            {/* Bottom actions */}
            <div className="p-4 border-t" style={{ borderColor: '#ffeedd' }}>
              {user ? (
                <button onClick={handleLogout}
                  className="w-full flex items-center gap-4 px-4 py-3.5 rounded-xl font-semibold text-[#b02500] hover:bg-[#b02500]/5 transition-all">
                  <span className="material-symbols-outlined">logout</span>
                  <span>Sign Out</span>
                </button>
              ) : (
                <Link to="/login" onClick={() => setSidebarOpen(false)}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3.5 rounded-full font-bold text-white transition-all"
                  style={{ background: 'linear-gradient(135deg, #784200, #fd9412)' }}>
                  <span className="material-symbols-outlined">login</span>
                  <span>Sign In</span>
                </Link>
              )}
            </div>
          </aside>
        </div>
      )}

      {/* Inline animation style */}
      <style>{`
        @keyframes slideIn {
          from { transform: translateX(-100%); }
          to { transform: translateX(0); }
        }
        .animate-slide-in {
          animation: slideIn 0.25s ease-out;
        }
      `}</style>
    </>
  );
}
