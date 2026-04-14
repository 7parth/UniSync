import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import TopBar from '../components/TopBar';
import BottomNav from '../components/BottomNav';
import Spinner from '../components/Spinner';
import ErrorMessage from '../components/ErrorMessage';
import api from '../services/api';

export default function ProfilePage() {
  const { user, loading, logout, refreshUser } = useAuth();
  const navigate = useNavigate();
  const [editing, setEditing] = useState(false);
  const [editForm, setEditForm] = useState({ name: '', department: '', year: '' });
  const [editLoading, setEditLoading] = useState(false);
  const [editError, setEditError] = useState('');
  const [editSuccess, setEditSuccess] = useState('');

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const openEdit = () => {
    setEditForm({
      name: user?.name || '',
      department: user?.department || '',
      year: user?.year || '',
    });
    setEditError('');
    setEditSuccess('');
    setEditing(true);
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    setEditLoading(true);
    setEditError('');
    setEditSuccess('');
    try {
      await api.put('/auth/me', editForm);
      await refreshUser();
      setEditSuccess('Profile updated successfully!');
      setTimeout(() => {
        setEditing(false);
        setEditSuccess('');
      }, 1500);
    } catch (err) {
      setEditError(err.response?.data?.message || 'Failed to update profile');
    } finally {
      setEditLoading(false);
    }
  };

  if (loading) return <div style={{ background: '#fff5ec' }} className="min-h-screen"><TopBar /><Spinner /></div>;

  if (!user) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center pb-28" style={{ background: '#fff5ec' }}>
        <TopBar />
        <div className="text-center px-6">
          <h2 className="text-2xl font-bold text-[#442900] mb-4" style={{ fontFamily: 'Plus Jakarta Sans' }}>Sign in to view your profile</h2>
          <Link to="/login" className="text-white px-8 py-3 rounded-full font-bold inline-block"
            style={{ background: 'linear-gradient(135deg, #784200, #fd9412)' }}>Sign In</Link>
        </div>
        <BottomNav />
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-32" style={{ background: '#fff5ec' }}>
      <TopBar showBack />
      <main className="max-w-2xl mx-auto px-6 mt-8 space-y-10">
        {/* Profile header */}
        <section className="flex flex-col items-center text-center space-y-4">
          <div className="relative">
            <div className="w-32 h-32 rounded-full border-4 border-white shadow-xl overflow-hidden flex items-center justify-center"
              style={{ background: '#ffd6a5' }}>
              {user.avatar ? (
                <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
              ) : (
                <span className="material-symbols-outlined text-[#894d00] text-6xl">person</span>
              )}
            </div>
          </div>
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[#442900]"
              style={{ fontFamily: 'Plus Jakarta Sans' }}>{user.name}</h2>
            <p className="text-[#894d00] font-semibold">{user.department} {user.year && `• Year ${user.year}`}</p>
            <p className="text-sm text-[#785525] mt-1">{user.email}</p>
          </div>
        </section>

        {/* Clubs & Events bento */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <section className="p-6 rounded-[2rem] space-y-6" style={{ background: '#ffeedd' }}>
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-lg text-[#442900]" style={{ fontFamily: 'Plus Jakarta Sans' }}>My Clubs</h3>
              <Link to="/clubs" className="text-xs font-bold uppercase tracking-widest text-[#894d00]">View All</Link>
            </div>
            <div className="space-y-3">
              {user.clubs?.length > 0 ? user.clubs.map((club) => (
                <Link key={club._id || club} to={`/clubs/${club._id || club}`}
                  className="bg-white p-4 rounded-2xl flex items-center gap-4 hover:translate-x-1 transition-all">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center text-[#fd9412]"
                    style={{ background: 'rgba(253,148,18,0.1)' }}>
                    <span className="material-symbols-outlined">groups</span>
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-[#442900]">{club.name || 'Club'}</p>
                    <p className="text-xs text-[#785525]">{club.category || 'Member'}</p>
                  </div>
                  <span className="material-symbols-outlined text-[#d2a56d]">chevron_right</span>
                </Link>
              )) : (
                <p className="text-sm text-[#785525]">No clubs joined yet.</p>
              )}
            </div>
          </section>

          <section className="p-6 rounded-[2rem] space-y-6" style={{ background: '#ffe4c6' }}>
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-lg text-[#442900]" style={{ fontFamily: 'Plus Jakarta Sans' }}>Events</h3>
              {user.registeredEvents?.length > 0 && (
                <div className="text-white text-[10px] px-2 py-1 rounded-full font-bold uppercase tracking-tighter"
                  style={{ background: '#fd9412' }}>
                  {user.registeredEvents.length} Registered
                </div>
              )}
            </div>
            {user.registeredEvents?.length > 0 ? (
              <div className="space-y-3">
                {user.registeredEvents.slice(0, 3).map((ev) => (
                  <Link key={ev._id || ev} to={`/events/${ev._id || ev}`}
                    className="bg-white p-4 rounded-2xl flex items-center gap-4 hover:translate-x-1 transition-all">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center text-[#fd9412]"
                      style={{ background: 'rgba(253,148,18,0.1)' }}>
                      <span className="material-symbols-outlined">event</span>
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-[#442900] text-sm">{ev.title || 'Event'}</p>
                      {ev.date && <p className="text-xs text-[#785525]">{new Date(ev.date).toLocaleDateString()}</p>}
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="text-sm text-[#785525]">No events registered yet.</p>
            )}
          </section>
        </div>

        {/* Settings */}
        <section className="p-2 rounded-[2.5rem]" style={{ background: 'rgba(255,238,221,0.5)' }}>
          <div className="bg-white rounded-[2rem] p-6 space-y-1">
            <h3 className="font-bold text-lg px-2 pb-4 text-[#442900]" style={{ fontFamily: 'Plus Jakarta Sans' }}>Settings</h3>
            <button onClick={openEdit}
              className="w-full flex items-center justify-between p-4 rounded-2xl transition-colors hover:bg-[#ffeedd]">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-[#442900]"
                  style={{ background: '#ffeedd' }}>
                  <span className="material-symbols-outlined">person_edit</span>
                </div>
                <span className="font-bold text-[#442900]">Edit Profile</span>
              </div>
              <span className="material-symbols-outlined text-[#d2a56d]" style={{ fontSize: '16px' }}>arrow_forward_ios</span>
            </button>
            <button
              className="w-full flex items-center justify-between p-4 rounded-2xl transition-colors hover:bg-[#ffeedd] opacity-50 cursor-not-allowed"
              title="Coming soon">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-[#442900]"
                  style={{ background: '#ffeedd' }}>
                  <span className="material-symbols-outlined">notifications_active</span>
                </div>
                <span className="font-bold text-[#442900]">Notifications</span>
              </div>
              <span className="text-xs font-bold text-[#96703d] bg-[#ffeedd] px-3 py-1 rounded-full">Coming Soon</span>
            </button>
          </div>
        </section>

        <button onClick={handleLogout}
          className="w-full py-5 rounded-full font-extrabold flex items-center justify-center gap-2 transition-all active:scale-95 hover:bg-[#b02500]/5"
          style={{ background: 'rgba(255,214,165,0.3)', color: '#b02500', fontFamily: 'Plus Jakarta Sans' }}>
          <span className="material-symbols-outlined">logout</span>
          Sign Out
        </button>
      </main>

      {/* Edit Profile modal */}
      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
          <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" onClick={() => setEditing(false)} />
          <div className="relative w-full max-w-md bg-white rounded-[2rem] p-8 shadow-2xl" style={{ background: '#fff' }}>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-extrabold text-[#442900]" style={{ fontFamily: 'Plus Jakarta Sans' }}>Edit Profile</h3>
              <button onClick={() => setEditing(false)} className="text-[#894d00] p-2 rounded-full hover:bg-[#ffeedd] transition-colors">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            {editError && <div className="mb-4"><ErrorMessage message={editError} /></div>}
            {editSuccess && (
              <div className="mb-4 flex items-center gap-2 bg-green-50 text-green-700 rounded-xl px-4 py-3 text-sm font-semibold">
                <span className="material-symbols-outlined text-base">check_circle</span>
                {editSuccess}
              </div>
            )}

            <form onSubmit={handleEditSubmit} className="space-y-5">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-bold text-[#442900] px-1">Full Name</label>
                <input type="text" required value={editForm.name}
                  onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                  className="w-full rounded-xl px-4 py-3.5 text-[#442900] placeholder:text-[#785525]/50 outline-none focus:ring-2 focus:ring-[#894d00]/20 transition-all"
                  style={{ background: '#ffeedd', border: 'none' }} />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-bold text-[#442900] px-1">Department</label>
                <select value={editForm.department} onChange={(e) => setEditForm({ ...editForm, department: e.target.value })}
                  className="w-full rounded-xl px-4 py-3.5 text-[#442900] outline-none focus:ring-2 focus:ring-[#894d00]/20 transition-all appearance-none"
                  style={{ background: '#ffeedd', border: 'none' }}>
                  {['Computer Science', 'Engineering', 'Fine Arts', 'Business School', 'Natural Sciences'].map((d) => <option key={d}>{d}</option>)}
                </select>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-bold text-[#442900] px-1">Year</label>
                <div className="grid grid-cols-4 gap-2">
                  {['1ST', '2ND', '3RD', '4TH'].map((y) => (
                    <button key={y} type="button" onClick={() => setEditForm({ ...editForm, year: y })}
                      className="py-3 rounded-xl font-bold text-xs transition-all"
                      style={{ background: editForm.year === y ? '#894d00' : '#ffeedd', color: editForm.year === y ? '#fff' : '#442900' }}>
                      {y}
                    </button>
                  ))}
                </div>
              </div>
              <button type="submit" disabled={editLoading}
                className="w-full py-4 rounded-full text-white font-extrabold text-lg tracking-tight transition-all hover:scale-[1.02] active:scale-95 disabled:opacity-60"
                style={{ background: 'linear-gradient(135deg, #784200, #fd9412)', fontFamily: 'Plus Jakarta Sans' }}>
                {editLoading ? 'Saving...' : 'Save Changes'}
              </button>
            </form>
          </div>
        </div>
      )}

      <BottomNav />
    </div>
  );
}
