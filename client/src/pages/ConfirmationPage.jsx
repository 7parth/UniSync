import { useLocation, Navigate, Link } from 'react-router-dom';
import TopBar from '../components/TopBar';

export default function ConfirmationPage() {
  const { state } = useLocation();
  const reg = state?.registration;

  if (!reg) {
    return <Navigate to="/events" replace />;
  }

  return (
    <div className="min-h-screen flex flex-col" style={{ background: '#fff5ec' }}>
      <TopBar showBack />
      <main className="flex-grow flex flex-col items-center px-6 py-8 max-w-2xl mx-auto w-full">
        {/* Success header */}
        <div className="flex flex-col items-center text-center mb-10">
          <div className="w-20 h-20 rounded-full flex items-center justify-center mb-6"
            style={{ background: 'linear-gradient(135deg, #784200, #fd9412)', boxShadow: '0 12px 24px rgba(137,77,0,0.2)' }}>
            <span className="material-symbols-outlined text-white text-5xl filled-icon">check_circle</span>
          </div>
          <h2 className="font-extrabold text-4xl text-[#442900] tracking-tight mb-2"
            style={{ fontFamily: 'Plus Jakarta Sans' }}>You're Registered!</h2>
          <p className="text-[#785525] font-medium">Your spot is confirmed.</p>
        </div>

        {/* Ticket card */}
        <div className="w-full bg-white rounded-[2rem] overflow-hidden shadow-[0_12px_48px_0_rgba(68,41,0,0.08)]">
          <div className="p-8">
            <h3 className="text-2xl font-extrabold text-[#442900] mb-6 tracking-tight"
              style={{ fontFamily: 'Plus Jakarta Sans' }}>Registration Details</h3>
            <div className="space-y-4 mb-8">
              {[
                { icon: 'person', label: 'Name', value: reg.name },
                { icon: 'alternate_email', label: 'Email', value: reg.email },
                { icon: 'school', label: 'Department', value: reg.department },
                { icon: 'grade', label: 'Year', value: reg.year },
              ].map(({ icon, label, value }) => (
                <div key={label} className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-[#894d00]"
                    style={{ background: '#ffeedd' }}>
                    <span className="material-symbols-outlined">{icon}</span>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-[#785525]/60">{label}</p>
                    <p className="font-bold text-[#442900]">{value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* QR placeholder */}
            <div className="flex flex-col items-center pt-8 border-t-2 border-dashed" style={{ borderColor: '#ffe4c6' }}>
              <div className="p-6 bg-white rounded-3xl shadow-inner mb-4 relative border-2" style={{ borderColor: '#ffeedd' }}>
                <div className="w-36 h-36 flex items-center justify-center rounded-2xl"
                  style={{ background: '#ffeedd' }}>
                  <span className="material-symbols-outlined text-[#894d00] text-6xl">qr_code_2</span>
                </div>
                <div className="absolute top-4 left-4 w-4 h-4 border-t-4 border-l-4 border-[#894d00] rounded-tl-lg" />
                <div className="absolute top-4 right-4 w-4 h-4 border-t-4 border-r-4 border-[#894d00] rounded-tr-lg" />
                <div className="absolute bottom-4 left-4 w-4 h-4 border-b-4 border-l-4 border-[#894d00] rounded-bl-lg" />
                <div className="absolute bottom-4 right-4 w-4 h-4 border-b-4 border-r-4 border-[#894d00] rounded-br-lg" />
              </div>
              <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#785525]/50">
                Ticket ID: {reg.ticketId}
              </p>
            </div>
          </div>
        </div>

        <div className="w-full mt-10 grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link to="/events"
            className="w-full h-16 rounded-full text-white font-bold flex items-center justify-center gap-3 transition-all active:scale-95"
            style={{ background: 'linear-gradient(to right, #784200, #fd9412)', fontFamily: 'Plus Jakarta Sans' }}>
            <span className="material-symbols-outlined">event</span>
            Back to Events
          </Link>
          <Link to="/profile"
            className="w-full h-16 rounded-full font-bold flex items-center justify-center gap-3 transition-all active:scale-95"
            style={{ background: '#ffd6a5', color: '#442900', fontFamily: 'Plus Jakarta Sans' }}>
            <span className="material-symbols-outlined">person</span>
            View Profile
          </Link>
        </div>

        <p className="mt-12 text-center text-sm text-[#785525] font-medium max-w-sm">
          A confirmation has been saved to your profile. Present the QR code at the entrance.
        </p>
      </main>
    </div>
  );
}
