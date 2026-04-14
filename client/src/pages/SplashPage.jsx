import { useNavigate } from 'react-router-dom';

export default function SplashPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-between overflow-hidden relative"
      style={{ background: '#fff5ec' }}>
      {/* Background glows */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[50%] rounded-full"
          style={{ background: 'rgba(253,148,18,0.15)', filter: 'blur(100px)' }} />
        <div className="absolute bottom-[-5%] left-[-5%] w-[40%] h-[40%] rounded-full"
          style={{ background: 'rgba(137,77,0,0.08)', filter: 'blur(80px)' }} />
      </div>

      <main className="relative z-10 w-full max-w-lg mx-auto flex-1 flex flex-col items-center px-8 text-center justify-between py-12">
        {/* Logo */}
        <div className="relative">
          <div className="bg-white p-10 rounded-[3rem] shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500">
            <div className="w-32 h-32 flex items-center justify-center rounded-[2rem] shadow-lg"
              style={{ background: 'linear-gradient(135deg, #784200, #fd9412)' }}>
              <span className="material-symbols-outlined text-white text-7xl filled-icon">sync</span>
            </div>
          </div>
        </div>

        {/* Brand text */}
        <div className="space-y-4">
          <h1 className="text-5xl font-black tracking-tighter text-[#894d00]"
            style={{ fontFamily: 'Plus Jakarta Sans' }}>
            UniSync
          </h1>
          <p className="text-lg font-medium text-[#785525] max-w-[280px] mx-auto leading-relaxed">
            Your entire campus life,{' '}
            <span className="text-[#eb8800]">perfectly harmonized.</span>
          </p>
        </div>

        {/* Illustration */}
        <div className="w-full flex gap-4 items-end justify-center">
          <div className="w-24 h-44 rounded-t-full overflow-hidden shadow-xl" style={{ background: '#ffd6a5' }}>
            <img src="https://images.unsplash.com/photo-1562774053-701939374585?w=200&q=80"
              alt="Campus" className="w-full h-full object-cover opacity-80" />
          </div>
          <div className="w-32 h-64 rounded-full overflow-hidden shadow-2xl" style={{ background: '#fd9412' }}>
            <img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=200&q=80"
              alt="Students" className="w-full h-full object-cover opacity-90" />
          </div>
          <div className="w-24 h-44 rounded-t-full overflow-hidden shadow-lg" style={{ background: '#ffe4c6' }}>
            <img src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=200&q=80"
              alt="Campus garden" className="w-full h-full object-cover opacity-70" />
          </div>
        </div>
      </main>

      <footer className="relative z-10 w-full max-w-lg px-8 pb-16">
        <div className="flex flex-col gap-4">
          <button
            onClick={() => navigate('/login')}
            className="w-full py-5 px-8 rounded-full text-white font-bold text-lg flex items-center justify-center gap-3 transition-all hover:scale-[1.02] active:scale-95"
            style={{ background: 'linear-gradient(to right, #784200, #fd9412)', boxShadow: '0 12px 24px rgba(137,77,0,0.3)', fontFamily: 'Plus Jakarta Sans' }}>
            Get Started
            <span className="material-symbols-outlined text-2xl">arrow_forward</span>
          </button>
          <p className="text-center text-sm font-medium text-[#785525]/60 tracking-wide">
            Version 1.0.0 • Built for Future Leaders
          </p>
        </div>
      </footer>

      <div className="fixed top-0 left-0 w-full h-2 opacity-60"
        style={{ background: 'linear-gradient(to right, #784200, #fd9412, #fedb42)' }} />
    </div>
  );
}
