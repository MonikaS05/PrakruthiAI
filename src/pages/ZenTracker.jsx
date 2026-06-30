import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Flame, CheckCircle2, Plus, Trash2, Trophy, Sun, Sparkles, Zap, Calendar } from 'lucide-react';

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&family=Cinzel:wght@400;500;600&display=swap');

  @keyframes zenSpin    { to { transform: rotate(360deg); } }
  @keyframes zenFloat   { 0%{transform:translateY(105vh) scale(0.5);opacity:0} 8%{opacity:0.6} 92%{opacity:0.25} 100%{transform:translateY(-10vh) scale(1);opacity:0} }
  @keyframes zenPulse   { 0%,100%{opacity:0.1} 50%{opacity:0.18} }
  @keyframes zenGlow    { 0%,100%{box-shadow:0 0 60px rgba(212,168,83,0.06),0 0 120px rgba(125,186,138,0.03)} 50%{box-shadow:0 0 80px rgba(212,168,83,0.11),0 0 160px rgba(125,186,138,0.06)} }
  @keyframes zenSlideIn { 0%{opacity:0;transform:translateY(18px)} 100%{opacity:1;transform:translateY(0)} }
  @keyframes zenBounce  { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-5px)} }
  @keyframes zenFadeIn  { from{opacity:0;transform:scale(0.96)} to{opacity:1;transform:scale(1)} }
  @keyframes zenCelebrate { 0%{transform:scale(1)} 50%{transform:scale(1.06)} 100%{transform:scale(1)} }

  .zt-root {
    font-family:'Cormorant Garamond',Georgia,serif;
    min-height:100vh; width:100%;
    position:relative; overflow-x:hidden;
    background: radial-gradient(ellipse at 30% 20%, #0f1a10 0%, #080b08 40%, #06090a 100%);
    color:#e5d9be;
  }
  .zt-root *,.zt-root *::before,.zt-root *::after { box-sizing:border-box; margin:0; padding:0; }

  /* ── MANDALA BG ── */
  .zt-mandala-bg {
    position:fixed; width:700px; height:700px;
    top:50%; left:50%; transform:translate(-50%,-50%);
    opacity:0.09; pointer-events:none;
    animation:zenPulse 7s ease-in-out infinite;
    z-index:0;
  }

  /* ── PARTICLES ── */
  .zt-particle {
    position:fixed; border-radius:50%;
    animation:zenFloat linear infinite;
    pointer-events:none; bottom:0; z-index:0;
  }

  /* ── LAYOUT ── */
  .zt-inner { position:relative; z-index:1; max-width:760px; margin:0 auto; padding:3rem 1.8rem 5rem; }

  /* ── HEADER ── */
  .zt-header { display:flex; justify-content:space-between; align-items:center; margin-bottom:3.5rem; }

  .zt-back {
    display:flex; align-items:center; gap:0.7rem;
    background:none; border:1px solid rgba(212,168,83,0.12);
    border-radius:50px; padding:0.55rem 1.1rem 0.55rem 0.75rem;
    color:rgba(229,217,190,0.4); cursor:pointer;
    font-family:'Cinzel',serif; font-size:9px; letter-spacing:0.35em; text-transform:uppercase;
    transition:all 0.25s ease;
  }
  .zt-back:hover { border-color:rgba(212,168,83,0.35); color:#e5d9be; background:rgba(212,168,83,0.05); }
  .zt-back svg { opacity:0.6; }

  .zt-streak-pill {
    display:flex; align-items:center; gap:0.6rem;
    background:linear-gradient(135deg, rgba(212,168,83,0.08) 0%, rgba(192,122,58,0.06) 100%);
    border:1px solid rgba(212,168,83,0.22);
    border-radius:50px; padding:0.6rem 1.3rem;
    box-shadow:0 0 30px rgba(212,168,83,0.08);
    transition:all 0.3s ease;
  }
  .zt-streak-pill.celebrating { animation:zenCelebrate 0.6s ease; box-shadow:0 0 40px rgba(212,168,83,0.25); }
  .zt-streak-text { font-family:'Cinzel',serif; font-size:9px; letter-spacing:0.38em; color:#d4a853; font-weight:600; }

  /* ── TITLE SECTION ── */
  .zt-title-section { text-align:center; margin-bottom:3rem; animation:zenSlideIn 0.6s ease; }
  .zt-title { font-family:'Cinzel',serif; font-size:3.2rem; font-weight:400; letter-spacing:-0.02em; color:#e5d9be; line-height:1; margin-bottom:0.7rem; }
  .zt-subtitle { font-family:'Cinzel',serif; font-size:8.5px; letter-spacing:0.45em; color:rgba(212,168,83,0.38); text-transform:uppercase; margin-bottom:1.2rem; }

  .zt-badge {
    display:inline-flex; align-items:center; gap:0.5rem;
    border:1px solid rgba(212,168,83,0.25);
    border-radius:50px; padding:0.45rem 1.2rem;
    background:rgba(212,168,83,0.06);
  }
  .zt-badge-label { font-family:'Cinzel',serif; font-size:8px; letter-spacing:0.38em; color:rgba(212,168,83,0.7); text-transform:uppercase; }

  /* ── SEPARATOR ── */
  .zt-sep { width:100%; height:1px; background:linear-gradient(to right,transparent,rgba(212,168,83,0.18),transparent); margin:0.6rem 0 2rem; }

  /* ── STAT CARDS ── */
  .zt-stat-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:0.9rem; margin-bottom:2rem; }
  .zt-stat-card {
    background:linear-gradient(160deg, rgba(18,24,14,0.9) 0%, rgba(10,14,10,0.9) 100%);
    border:1px solid rgba(212,168,83,0.12);
    border-radius:20px; padding:1.3rem 1rem;
    display:flex; flex-direction:column; align-items:center; text-align:center;
    transition:all 0.25s ease; cursor:default;
  }
  .zt-stat-card:hover { border-color:rgba(212,168,83,0.28); background:rgba(212,168,83,0.04); }
  .zt-stat-card.clickable { cursor:pointer; }
  .zt-stat-icon { margin-bottom:0.55rem; opacity:0.55; }
  .zt-stat-lbl { font-family:'Cinzel',serif; font-size:7.5px; letter-spacing:0.4em; color:rgba(229,217,190,0.3); text-transform:uppercase; margin-bottom:0.4rem; }
  .zt-stat-val { font-family:'Cinzel',serif; font-size:1.35rem; color:#e5d9be; font-weight:500; }

  /* ── STATS PANEL ── */
  .zt-stats-panel {
    background:linear-gradient(160deg, rgba(18,24,14,0.97) 0%, rgba(10,14,10,0.97) 100%);
    border:1px solid rgba(212,168,83,0.18); border-radius:24px;
    padding:2rem; margin-bottom:2rem;
    animation:zenFadeIn 0.35s ease;
  }
  .zt-stats-header { display:flex; justify-content:space-between; align-items:center; margin-bottom:1.5rem; }
  .zt-stats-title { font-family:'Cinzel',serif; font-size:0.85rem; letter-spacing:0.3em; color:rgba(212,168,83,0.7); text-transform:uppercase; }
  .zt-stats-close { background:none; border:none; color:rgba(229,217,190,0.3); cursor:pointer; font-size:1.1rem; transition:color 0.2s; padding:0.2rem 0.5rem; }
  .zt-stats-close:hover { color:#e5d9be; }

  .zt-stats-sub-grid { display:grid; grid-template-columns:1fr 1fr; gap:1rem; margin-bottom:1.4rem; }
  .zt-stats-box { background:rgba(212,168,83,0.04); border:1px solid rgba(212,168,83,0.1); border-radius:16px; padding:1.2rem; }
  .zt-stats-box-lbl { font-family:'Cinzel',serif; font-size:7px; letter-spacing:0.4em; color:rgba(229,217,190,0.3); text-transform:uppercase; margin-bottom:0.6rem; }
  .zt-stats-num { font-family:'Cinzel',serif; font-size:2rem; color:#d4a853; margin-bottom:0.6rem; }
  .zt-prog-bg { height:1.5px; background:rgba(212,168,83,0.1); border-radius:99px; overflow:hidden; margin-bottom:0.4rem; }
  .zt-prog-fill { height:100%; border-radius:99px; background:linear-gradient(to right,#4a7c59,#7dba8a,#d4a853); transition:width 0.55s ease; }
  .zt-stats-pct { font-family:'Cinzel',serif; font-size:8px; color:rgba(229,217,190,0.25); letter-spacing:0.2em; }

  .zt-days-lbl { font-family:'Cinzel',serif; font-size:7.5px; letter-spacing:0.4em; color:rgba(229,217,190,0.3); text-transform:uppercase; margin-bottom:0.7rem; }
  .zt-days-row { display:flex; gap:0.4rem; }
  .zt-day-cell {
    flex:1; height:44px; border-radius:10px; border:1px solid;
    display:flex; align-items:center; justify-content:center;
    font-family:'Cinzel',serif; font-size:10px; transition:all 0.2s;
  }
  .zt-day-cell.done { background:rgba(125,186,138,0.15); border-color:rgba(125,186,138,0.35); color:#7dba8a; }
  .zt-day-cell.pending { background:rgba(212,168,83,0.03); border-color:rgba(212,168,83,0.08); color:rgba(229,217,190,0.2); }

  /* ── DAILY PROGRESS BAR ── */
  .zt-prog-section { margin-bottom:1.8rem; }
  .zt-prog-header { display:flex; justify-content:space-between; align-items:center; margin-bottom:0.6rem; }
  .zt-prog-label { font-family:'Cinzel',serif; font-size:8px; letter-spacing:0.4em; color:rgba(229,217,190,0.3); text-transform:uppercase; }
  .zt-prog-pct { font-family:'Cinzel',serif; font-size:9px; letter-spacing:0.25em; color:#d4a853; }
  .zt-prog-track { height:1.5px; background:rgba(212,168,83,0.08); border-radius:99px; overflow:hidden; }
  .zt-prog-bar { height:100%; background:linear-gradient(to right,#4a7c59,#7dba8a,#d4a853); border-radius:99px; transition:width 0.55s ease; }

  /* ── CELEBRATION BANNER ── */
  .zt-celebration {
    background:rgba(212,168,83,0.06); border:1px solid rgba(212,168,83,0.25);
    border-radius:16px; padding:1rem 1.4rem; margin-bottom:1.5rem;
    text-align:center; animation:zenCelebrate 0.6s ease;
    font-family:'Cinzel',serif; font-size:9px; letter-spacing:0.35em;
    color:rgba(212,168,83,0.8); text-transform:uppercase;
  }

  /* ── TASK CARD ── */
  .zt-task-card {
    background:linear-gradient(160deg, rgba(18,24,14,0.97) 0%, rgba(10,14,10,0.97) 100%);
    border:1px solid rgba(212,168,83,0.15);
    border-radius:28px; padding:2.2rem 2rem;
    animation:zenGlow 6s ease-in-out infinite;
    box-shadow:0 0 0 1px rgba(212,168,83,0.03) inset, 0 40px 80px rgba(0,0,0,0.5);
    margin-bottom:1.5rem;
  }

  .zt-task-row {
    display:flex; align-items:center; justify-content:space-between;
    padding:0.9rem 1rem; border-radius:14px; margin-bottom:0.5rem;
    border:1px solid transparent;
    transition:all 0.22s ease;
    cursor:pointer;
  }
  .zt-task-row:hover { background:rgba(212,168,83,0.04); border-color:rgba(212,168,83,0.1); }
  .zt-task-row.done { background:rgba(125,186,138,0.06); border-color:rgba(125,186,138,0.18); }
  .zt-task-left { display:flex; align-items:center; gap:1rem; flex:1; }

  .zt-check {
    width:24px; height:24px; border-radius:50%;
    border:1.5px solid rgba(212,168,83,0.3);
    display:flex; align-items:center; justify-content:center;
    flex-shrink:0; transition:all 0.22s ease; background:transparent;
    cursor:pointer;
  }
  .zt-check.done { border-color:#7dba8a; background:rgba(125,186,138,0.2); }
  .zt-check-dot { width:6px; height:6px; border-radius:50%; background:#7dba8a; opacity:0; transition:all 0.2s; }
  .zt-check.done .zt-check-dot { opacity:1; }

  .zt-task-text { font-size:1.05rem; font-weight:300; color:rgba(229,217,190,0.65); font-style:italic; transition:all 0.22s; }
  .zt-task-row:hover .zt-task-text { color:#e5d9be; }
  .zt-task-row.done .zt-task-text { color:rgba(229,217,190,0.25); text-decoration:line-through; }

  .zt-delete {
    background:none; border:none; cursor:pointer;
    color:rgba(212,168,83,0.12); transition:all 0.2s; padding:0.3rem;
    opacity:0;
  }
  .zt-task-row:hover .zt-delete { opacity:1; }
  .zt-delete:hover { color:rgba(192,80,60,0.7); }

  /* ── INPUT ── */
  .zt-input-row { display:flex; gap:0.7rem; margin-top:1.4rem; padding-top:1.4rem; border-top:1px solid rgba(212,168,83,0.08); }
  .zt-input {
    flex:1; background:rgba(212,168,83,0.04); border:1px solid rgba(212,168,83,0.12);
    border-radius:14px; padding:0.9rem 1.2rem;
    color:#e5d9be; font-family:'Cormorant Garamond',serif; font-size:1rem; font-style:italic;
    outline:none; transition:all 0.22s; letter-spacing:0.02em;
  }
  .zt-input::placeholder { color:rgba(229,217,190,0.18); }
  .zt-input:focus { border-color:rgba(212,168,83,0.35); background:rgba(212,168,83,0.07); }
  .zt-add-btn {
    background:rgba(212,168,83,0.08); border:1px solid rgba(212,168,83,0.18);
    border-radius:14px; padding:0.9rem 1.1rem;
    color:#d4a853; cursor:pointer; transition:all 0.22s;
    display:flex; align-items:center; justify-content:center;
  }
  .zt-add-btn:hover { background:rgba(212,168,83,0.15); border-color:rgba(212,168,83,0.35); }

  /* ── POWER METER ── */
  .zt-power {
    background:linear-gradient(160deg, rgba(18,24,14,0.9) 0%, rgba(10,14,10,0.9) 100%);
    border:1px solid rgba(212,168,83,0.12); border-radius:24px;
    padding:1.8rem; text-align:center;
  }
  .zt-power-lbl { font-family:'Cinzel',serif; font-size:7.5px; letter-spacing:0.45em; color:rgba(212,168,83,0.38); text-transform:uppercase; margin-bottom:0.6rem; display:flex; align-items:center; justify-content:center; gap:0.5rem; }
  .zt-power-val { font-family:'Cinzel',serif; font-size:1.6rem; color:#e5d9be; margin-bottom:0.5rem; }
  .zt-power-sub { font-size:0.88rem; font-style:italic; color:rgba(229,217,190,0.28); font-weight:300; }

  /* ── MODAL ── */
  .zt-modal-overlay { position:fixed; inset:0; background:rgba(0,0,0,0.85); backdrop-filter:blur(12px); display:flex; align-items:center; justify-content:center; z-index:100; }
  .zt-modal {
    background:linear-gradient(160deg, rgba(18,24,14,0.99) 0%, rgba(10,14,10,0.99) 100%);
    border:1px solid rgba(212,168,83,0.22); border-radius:28px;
    padding:3rem 2.5rem; max-width:420px; width:92%; text-align:center;
    animation:zenFadeIn 0.4s cubic-bezier(0.34,1.3,0.64,1);
    box-shadow:0 40px 100px rgba(0,0,0,0.8), 0 0 80px rgba(212,168,83,0.06);
  }
  .zt-modal-icon { font-size:3rem; margin-bottom:1.2rem; }
  .zt-modal-title { font-family:'Cinzel',serif; font-size:1.6rem; color:#e5d9be; margin-bottom:0.3rem; font-weight:400; }
  .zt-modal-streak { font-family:'Cinzel',serif; font-size:0.85rem; letter-spacing:0.3em; color:#d4a853; margin-bottom:1.5rem; }
  .zt-modal-quote { font-size:1rem; font-style:italic; color:rgba(229,217,190,0.5); margin-bottom:0.4rem; }
  .zt-modal-sub { font-family:'Cinzel',serif; font-size:8px; letter-spacing:0.38em; color:rgba(229,217,190,0.22); text-transform:uppercase; margin-bottom:2rem; }
  .zt-modal-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:0.6rem; margin-bottom:2rem; }
  .zt-modal-stat { background:rgba(212,168,83,0.04); border:1px solid rgba(212,168,83,0.12); border-radius:14px; padding:0.9rem 0.5rem; }
  .zt-modal-stat-lbl { font-family:'Cinzel',serif; font-size:7px; letter-spacing:0.3em; color:rgba(229,217,190,0.25); text-transform:uppercase; margin-bottom:0.4rem; }
  .zt-modal-stat-val { font-family:'Cinzel',serif; font-size:1.4rem; color:#d4a853; }
  .zt-modal-cta {
    width:100%; border:none; border-radius:50px; padding:1.05rem;
    background:linear-gradient(135deg, #8a6520 0%, #d4a853 45%, #b8860b 100%);
    color:#0d1008; font-family:'Cinzel',serif; font-size:9.5px;
    letter-spacing:0.38em; text-transform:uppercase; cursor:pointer;
    font-weight:600; transition:all 0.25s ease;
    box-shadow:0 4px 24px rgba(212,168,83,0.25), 0 1px 0 rgba(255,240,180,0.3) inset;
  }
  .zt-modal-cta:hover { transform:translateY(-2px); box-shadow:0 8px 32px rgba(212,168,83,0.4); filter:brightness(1.08); }
`;

const PARTICLES = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  size: Math.random() * 4 + 2,
  left: Math.random() * 100,
  delay: Math.random() * 12,
  duration: Math.random() * 8 + 8,
  color: i % 3 === 0 ? '#d4a853' : i % 3 === 1 ? '#7dba8a' : '#c07a3a',
}));

const BigMandala = () => (
  <svg viewBox="0 0 200 200" style={{ width:'100%', height:'100%', animation:'zenSpin 90s linear infinite' }}>
    <g transform="translate(100,100)">
      <circle r="96" fill="none" stroke="#d4a853" strokeWidth="0.4"/>
      <circle r="80" fill="none" stroke="#7dba8a" strokeWidth="0.3"/>
      <circle r="64" fill="none" stroke="#d4a853" strokeWidth="0.4"/>
      <circle r="48" fill="none" stroke="#7dba8a" strokeWidth="0.3"/>
      <circle r="32" fill="none" stroke="#d4a853" strokeWidth="0.4"/>
      <circle r="16" fill="none" stroke="#7dba8a" strokeWidth="0.3"/>
      {[0,30,60,90,120,150].map(a => (
        <ellipse key={a} rx="7" ry="44" transform={`rotate(${a})`} fill="none" stroke="#d4a853" strokeWidth="0.3"/>
      ))}
      {[0,22.5,45,67.5].map(a => (
        <polygon key={a} points="0,-92 8,-8 92,0 8,8 0,92 -8,8 -92,0 -8,-8" transform={`rotate(${a})`} fill="none" stroke="#7dba8a" strokeWidth="0.3"/>
      ))}
    </g>
  </svg>
);

const MandalaIcon = ({ size = 36, color = '#d4a853' }) => (
  <svg width={size} height={size} viewBox="0 0 60 60" style={{ animation:'zenSpin 22s linear infinite', opacity:0.7 }}>
    <g transform="translate(30,30)">
      <circle r="28" fill="none" stroke={color} strokeWidth="0.7" opacity="0.8"/>
      <circle r="19" fill="none" stroke="#7dba8a" strokeWidth="0.5" opacity="0.6"/>
      <circle r="10" fill="none" stroke={color} strokeWidth="0.7" opacity="0.8"/>
      <circle r="3" fill={color} opacity="0.6"/>
      {[0,45,90,135].map(a => (
        <ellipse key={a} rx="3" ry="19" transform={`rotate(${a})`} fill="none" stroke={color} strokeWidth="0.5" opacity="0.7"/>
      ))}
    </g>
  </svg>
);

const achievementConfig = (streak) => {
  if (streak >= 30) return { emoji: '✦', label: 'Master', color: '#d4a853' };
  if (streak >= 21) return { emoji: '✧', label: 'Expert', color: '#c07a3a' };
  if (streak >= 14) return { emoji: '◈', label: 'Advanced', color: '#7dba8a' };
  if (streak >= 7)  return { emoji: '◇', label: 'Seeker', color: '#a8c4b0' };
  return                  { emoji: '○', label: 'Initiate', color: 'rgba(212,168,83,0.5)' };
};

const ZenTracker = ({ userProfile }) => {
  const navigate = useNavigate();

  const getInitialState = () => {
    const saved = localStorage.getItem('zenTrackerData');
    if (saved) { try { return JSON.parse(saved); } catch (e) {} }
    return null;
  };
  const initialData = getInitialState();

  const [streak, setStreak]                   = useState(initialData?.streak || 0);
  const [todos, setTodos]                     = useState(initialData?.todos || [
    { id: 1, text: 'Morning Pranayama', completed: false },
    { id: 2, text: 'Copper water intake', completed: false },
    { id: 3, text: 'Post-meal Vajrasana (5 mins)', completed: false },
    { id: 4, text: 'Digital detox before sleep', completed: false },
  ]);
  const [newTodo, setNewTodo]                 = useState('');
  const [completedToday, setCompletedToday]   = useState(initialData?.completedToday || false);
  const [celebration, setCelebration]         = useState(false);
  const [completionHistory, setCompletionHistory] = useState(initialData?.completionHistory || {});
  const [showStats, setShowStats]             = useState(false);
  const [lastStreakDate, setLastStreakDate]    = useState(initialData?.lastStreakDate || null);
  const [showModal, setShowModal]             = useState(false);

  const completedCount      = todos.filter(t => t.completed).length;
  const completionPct       = todos.length ? Math.round((completedCount / todos.length) * 100) : 0;
  const getTodayKey         = () => new Date().toISOString().split('T')[0];
  const isNewDay            = () => lastStreakDate !== getTodayKey();
  const achievement         = achievementConfig(streak);

  useEffect(() => {
    const todayKey = getTodayKey();
    if (initialData?.lastStreakDate && initialData.lastStreakDate !== todayKey) {
      setCompletedToday(false);
      setTodos(prev => prev.map(t => ({ ...t, completed: false })));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('zenTrackerData', JSON.stringify({ streak, todos, completionHistory, completedToday, lastStreakDate, lastUpdated: new Date().toISOString() }));
  }, [streak, todos, completionHistory, completedToday, lastStreakDate]);

  const getWeeklyStats = () => {
    let completed = 0;
    for (let i = 0; i < 7; i++) {
      const d = new Date(); d.setDate(d.getDate() - i);
      if (completionHistory[d.toISOString().split('T')[0]]) completed++;
    }
    return { completed, percentage: Math.round((completed / 7) * 100) };
  };
  const getMonthlyStats = () => {
    let completed = 0;
    for (let i = 0; i < 30; i++) {
      const d = new Date(); d.setDate(d.getDate() - i);
      if (completionHistory[d.toISOString().split('T')[0]]) completed++;
    }
    return { completed, percentage: Math.round((completed / 30) * 100) };
  };

  const weekly  = getWeeklyStats();
  const monthly = getMonthlyStats();

  const toggleTodo = (id) => {
    const updated = todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
    setTodos(updated);
    const allDone  = updated.every(t => t.completed);
    const todayKey = getTodayKey();
    if (allDone && !completedToday && isNewDay()) {
      setCompletedToday(true); setCelebration(true); setShowModal(true);
      setStreak(s => s + 1); setLastStreakDate(todayKey);
      setCompletionHistory(prev => ({ ...prev, [todayKey]: true }));
      setTimeout(() => setCelebration(false), 3000);
    } else if (!allDone && completedToday) {
      setCompletedToday(false);
      if (lastStreakDate === todayKey) { setStreak(s => Math.max(0, s - 1)); setLastStreakDate(null); }
    }
  };

  const addTodo = () => {
    if (!newTodo.trim()) return;
    setTodos(prev => [...prev, { id: Math.max(...prev.map(t => t.id), 0) + 1, text: newTodo.trim(), completed: false }]);
    setNewTodo('');
  };

  const powerLabel = completedToday ? 'Dharma fulfilled' : completionPct === 0 ? 'Awaiting intention' : `${completionPct}% awakened`;

  return (
    <div className="zt-root">
      <style>{css}</style>

      {/* Mandala bg */}
      <div className="zt-mandala-bg"><BigMandala /></div>

      {/* Particles */}
      {PARTICLES.map(p => (
        <div key={p.id} className="zt-particle" style={{ width: p.size, height: p.size, left: `${p.left}%`, background: p.color, animationDuration: `${p.duration}s`, animationDelay: `${p.delay}s`, opacity: 0.45 }} />
      ))}

      <div className="zt-inner">

        {/* ── HEADER ── */}
        <header className="zt-header">
          <button className="zt-back" onClick={() => navigate('/dashboard')}>
            <ArrowLeft size={14} />
            Return
          </button>
          <div className={`zt-streak-pill ${celebration ? 'celebrating' : ''}`}>
            <Flame size={15} color="#d4a853" style={{ opacity: 0.9 }} />
            <span className="zt-streak-text">{streak} day streak</span>
            <Zap size={13} color="#d4a853" style={{ opacity: 0.4 }} />
          </div>
        </header>

        {/* ── TITLE ── */}
        <div className="zt-title-section">
          <div style={{ display:'flex', justifyContent:'center', marginBottom:'0.8rem' }}>
            <MandalaIcon size={48} color="#d4a853" />
          </div>
          <h1 className="zt-title">Today's Niyama</h1>
          <p className="zt-subtitle">Consistency is the bridge to balance</p>
          <div className="zt-badge">
            <span style={{ color: achievement.color, fontSize:'0.9rem' }}>{achievement.emoji}</span>
            <span className="zt-badge-label" style={{ color: achievement.color }}>{achievement.label}</span>
          </div>
        </div>

        <div className="zt-sep" />

        {/* ── STAT CARDS ── */}
        <div className="zt-stat-grid">
          <div className="zt-stat-card">
            <Trophy size={18} color="#d4a853" className="zt-stat-icon" />
            <div className="zt-stat-lbl">Milestone</div>
            <div className="zt-stat-val">{streak}d</div>
          </div>
          <div className="zt-stat-card">
            <Sun size={18} color="#7dba8a" className="zt-stat-icon" />
            <div className="zt-stat-lbl">Today</div>
            <div className="zt-stat-val">{completionPct}%</div>
          </div>
          <div className="zt-stat-card clickable" onClick={() => setShowStats(s => !s)}>
            <Calendar size={18} color="#c07a3a" className="zt-stat-icon" />
            <div className="zt-stat-lbl">Progress</div>
            <div className="zt-stat-val" style={{ fontSize:'0.95rem', color:'rgba(212,168,83,0.6)' }}>
              {showStats ? 'Close' : 'View'}
            </div>
          </div>
        </div>

        {/* ── STATS PANEL ── */}
        {showStats && (
          <div className="zt-stats-panel">
            <div className="zt-stats-header">
              <span className="zt-stats-title">Chronicle of Practice</span>
              <button className="zt-stats-close" onClick={() => setShowStats(false)}>✕</button>
            </div>
            <div className="zt-stats-sub-grid">
              <div className="zt-stats-box">
                <div className="zt-stats-box-lbl">This Week</div>
                <div className="zt-stats-num">{weekly.completed}<span style={{ fontSize:'1rem', opacity:0.4 }}>/7</span></div>
                <div className="zt-prog-bg"><div className="zt-prog-fill" style={{ width:`${weekly.percentage}%` }} /></div>
                <div className="zt-stats-pct">{weekly.percentage}% complete</div>
              </div>
              <div className="zt-stats-box">
                <div className="zt-stats-box-lbl">This Month</div>
                <div className="zt-stats-num">{monthly.completed}<span style={{ fontSize:'1rem', opacity:0.4 }}>/30</span></div>
                <div className="zt-prog-bg"><div className="zt-prog-fill" style={{ width:`${monthly.percentage}%` }} /></div>
                <div className="zt-stats-pct">{monthly.percentage}% complete</div>
              </div>
            </div>
            <div className="zt-days-lbl">Last 7 Days</div>
            <div className="zt-days-row">
              {[...Array(7)].map((_, i) => {
                const d = new Date(); d.setDate(d.getDate() - i);
                const key  = d.toISOString().split('T')[0];
                const done = completionHistory[key];
                return (
                  <div key={i} className={`zt-day-cell ${done ? 'done' : 'pending'}`} title={d.toLocaleDateString()}>
                    {d.getDate()}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ── PROGRESS BAR ── */}
        <div className="zt-prog-section">
          <div className="zt-prog-header">
            <span className="zt-prog-label">Daily Progress</span>
            <span className="zt-prog-pct">{completionPct}%</span>
          </div>
          <div className="zt-prog-track">
            <div className="zt-prog-bar" style={{ width:`${completionPct}%` }} />
          </div>
        </div>

        {/* ── CELEBRATION ── */}
        {celebration && (
          <div className="zt-celebration">✦ &nbsp; Streak extended — the flame endures &nbsp; ✦</div>
        )}

        {/* ── TASK CARD ── */}
        <div className="zt-task-card">
          {todos.map(task => (
            <div key={task.id} className={`zt-task-row ${task.completed ? 'done' : ''}`} onClick={() => toggleTodo(task.id)}>
              <div className="zt-task-left">
                <div className={`zt-check ${task.completed ? 'done' : ''}`}>
                  <div className="zt-check-dot" />
                </div>
                <span className="zt-task-text">{task.text}</span>
              </div>
              <button className="zt-delete" onClick={e => { e.stopPropagation(); setTodos(prev => prev.filter(t => t.id !== task.id)); }}>
                <Trash2 size={13} />
              </button>
            </div>
          ))}

          <div className="zt-input-row">
            <input
              className="zt-input"
              type="text"
              placeholder="Set new intention…"
              value={newTodo}
              onChange={e => setNewTodo(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && addTodo()}
            />
            <button className="zt-add-btn" onClick={addTodo}>
              <Plus size={18} />
            </button>
          </div>
        </div>

        {/* ── POWER METER ── */}
        <div className="zt-power">
          <div className="zt-power-lbl">
            <Sparkles size={11} color="#d4a853" />
            Vital Force
          </div>
          <div className="zt-power-val">{powerLabel}</div>
          <p className="zt-power-sub">
            {completionPct === 100
              ? "Today's sadhana is complete. Rest in stillness."
              : `${todos.length - completedCount} intention${todos.length - completedCount !== 1 ? 's' : ''} remaining`}
          </p>
        </div>

      </div>

      {/* ── COMPLETION MODAL ── */}
      {showModal && (
        <div className="zt-modal-overlay">
          <div className="zt-modal">
            <div className="zt-modal-icon">✦</div>
            <h2 className="zt-modal-title">Sadhana Complete</h2>
            <p className="zt-modal-streak">{streak} Day Streak</p>
            <p className="zt-modal-quote">The discipline of today nourishes tomorrow.</p>
            <p className="zt-modal-sub">Return at dawn to extend your lineage</p>
            <div className="zt-modal-grid">
              <div className="zt-modal-stat">
                <div className="zt-modal-stat-lbl">Streak</div>
                <div className="zt-modal-stat-val">{streak}</div>
              </div>
              <div className="zt-modal-stat">
                <div className="zt-modal-stat-lbl">Weekly</div>
                <div className="zt-modal-stat-val">{weekly.completed}/7</div>
              </div>
              <div className="zt-modal-stat">
                <div className="zt-modal-stat-lbl">Monthly</div>
                <div className="zt-modal-stat-val">{monthly.completed}/30</div>
              </div>
            </div>
            <button className="zt-modal-cta" onClick={() => setShowModal(false)}>
              Enter stillness
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ZenTracker;