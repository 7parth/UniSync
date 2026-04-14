import { NavLink } from 'react-router-dom';

const navItems = [
  { to: '/', icon: 'home', label: 'Home' },
  { to: '/events', icon: 'calendar_month', label: 'Events' },
  { to: '/clubs', icon: 'groups', label: 'Clubs' },
  { to: '/profile', icon: 'person', label: 'Profile' },
];

export default function BottomNav() {
  return (
    <nav className="fixed bottom-4 left-1/2 -translate-x-1/2 w-[92%] max-w-md rounded-full z-50 flex justify-around items-center px-4 py-2"
      style={{ background: 'rgba(255,214,165,0.85)', backdropFilter: 'blur(20px)', boxShadow: '0 12px 24px rgba(68,41,0,0.08)' }}>
      {navItems.map(({ to, icon, label }) => (
        <NavLink
          key={to}
          to={to}
          end={to === '/'}
          className={({ isActive }) =>
            `flex flex-col items-center justify-center px-4 py-2 rounded-full transition-all duration-150 active:scale-90 ${
              isActive
                ? 'bg-gradient-to-br from-[#784200] to-[#fd9412] text-white'
                : 'text-[#442900]'
            }`
          }
        >
          <span className="material-symbols-outlined">{icon}</span>
          <span className="text-[10px] font-bold uppercase tracking-widest mt-1">{label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
