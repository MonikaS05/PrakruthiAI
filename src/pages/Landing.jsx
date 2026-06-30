import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Leaf, Heart, Zap, Eye, EyeOff, X, LogOut } from 'lucide-react';

const PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  size: Math.random() * 5 + 3,
  left: Math.random() * 100,
  delay: Math.random() * 12,
  duration: Math.random() * 8 + 8,
  color: i % 3 === 0 ? '#d4a853' : i % 3 === 1 ? '#7dba8a' : '#c07a3a',
}));

const BigMandala = () => (
  <svg viewBox="0 0 200 200" style={{ width: '100%', height: '100%', animation: 'landSpin 80s linear infinite' }}>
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

const MandalaIcon = ({ size = 44, color = '#d4a853' }) => (
  <svg width={size} height={size} viewBox="0 0 60 60"
    style={{ animation: 'landSpin 25s linear infinite', display: 'block' }}>
    <g transform="translate(30,30)">
      <circle r="27" fill="none" stroke={color} strokeWidth="0.7" opacity="0.7"/>
      <circle r="18" fill="none" stroke="#7dba8a" strokeWidth="0.5" opacity="0.5"/>
      <circle r="9"  fill="none" stroke={color} strokeWidth="0.7" opacity="0.7"/>
      <circle r="3"  fill={color} opacity="0.5"/>
      {[0,45,90,135].map(a => (
        <ellipse key={a} rx="3" ry="18" transform={`rotate(${a})`}
          fill="none" stroke={color} strokeWidth="0.5" opacity="0.6"/>
      ))}
      <polygon points="0,-22 3,-3 22,0 3,3 0,22 -3,3 -22,0 -3,-3"
        fill="none" stroke="#7dba8a" strokeWidth="0.5" opacity="0.5"/>
    </g>
  </svg>
);

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&family=Cinzel:wght@400;500&display=swap');

  @keyframes landSpin    { to { transform: rotate(360deg); } }
  @keyframes landFloat   { 0%{transform:translateY(105vh) scale(0.5);opacity:0} 8%{opacity:0.7} 92%{opacity:0.3} 100%{transform:translateY(-10vh) scale(1);opacity:0} }
  @keyframes landFadeIn  { from{opacity:0;transform:translateY(18px)} to{opacity:1;transform:translateY(0)} }
  @keyframes landGlow    { 0%,100%{box-shadow:0 0 60px rgba(212,168,83,0.06),0 40px 80px rgba(0,0,0,0.7)} 50%{box-shadow:0 0 100px rgba(212,168,83,0.12),0 40px 80px rgba(0,0,0,0.7)} }
  @keyframes landPulse   { 0%,100%{opacity:0.10} 50%{opacity:0.18} }
  @keyframes landModalIn { from{opacity:0;transform:translate(-50%,-48%) scale(0.95)} to{opacity:1;transform:translate(-50%,-50%) scale(1)} }
  @keyframes landOverIn  { from{opacity:0} to{opacity:1} }
  @keyframes landShake   { 0%,100%{transform:translateX(0)} 20%{transform:translateX(-8px)} 40%{transform:translateX(8px)} 60%{transform:translateX(-5px)} 80%{transform:translateX(5px)} }

  .land-root {
    font-family: 'Cormorant Garamond', Georgia, serif;
    min-height: 100vh; width: 100%; overflow-x: hidden;
    position: relative;
    background: radial-gradient(ellipse at 30% 20%, #0f1a10 0%, #080b08 40%, #06090a 100%);
    color: #e5d9be;
  }
  .land-root *, .land-root *::before, .land-root *::after { box-sizing: border-box; margin: 0; padding: 0; }

  .land-mandala-bg {
    position: fixed; width: 700px; height: 700px;
    top: 50%; left: 50%; transform: translate(-50%, -50%);
    opacity: 0.09; pointer-events: none;
    animation: landPulse 7s ease-in-out infinite;
  }
  .land-particle { position: fixed; border-radius: 50%; animation: landFloat linear infinite; pointer-events: none; }

  .land-nav {
    position: relative; z-index: 10;
    display: flex; justify-content: space-between; align-items: center;
    max-width: 1100px; margin: 0 auto; padding: 2rem;
  }
  .land-logo { display: flex; align-items: center; gap: 0.75rem; }
  .land-logo-mark {
    width: 36px; height: 36px; border-radius: 50%;
    border: 1px solid rgba(212,168,83,0.3);
    display: flex; align-items: center; justify-content: center;
    background: rgba(212,168,83,0.06);
    font-family: 'Cinzel', serif; font-size: 14px; color: #d4a853;
  }
  .land-logo-text {
    font-family: 'Cinzel', serif; font-size: 11px;
    letter-spacing: 0.38em; text-transform: uppercase;
    color: rgba(229,217,190,0.75);
  }
  .land-signin-btn {
    font-family: 'Cinzel', serif; font-size: 9px; letter-spacing: 0.38em;
    text-transform: uppercase; color: rgba(212,168,83,0.6);
    background: rgba(212,168,83,0.04); border: 1px solid rgba(212,168,83,0.18);
    border-radius: 99px; padding: 0.6rem 1.4rem; cursor: pointer;
    transition: all 0.25s ease;
  }
  .land-signin-btn:hover { background: rgba(212,168,83,0.1); color: #d4a853; border-color: rgba(212,168,83,0.4); }

  .land-nav-right { display: flex; align-items: center; gap: 0.85rem; }
  .land-user-pill {
    display: flex; align-items: center; gap: 0.75rem;
    padding: 0.45rem 1.1rem 0.45rem 0.45rem;
    border: 1px solid rgba(212,168,83,0.15);
    border-radius: 99px; background: rgba(212,168,83,0.04);
  }
  .land-avatar {
    width: 30px; height: 30px; border-radius: 50%;
    border: 1px solid rgba(212,168,83,0.28);
    background: rgba(212,168,83,0.1);
    display: flex; align-items: center; justify-content: center;
    font-family: 'Cinzel', serif; font-size: 11px; color: #d4a853; flex-shrink: 0;
  }
  .land-user-info { display: flex; flex-direction: column; line-height: 1.2; }
  .land-greeting { font-family: 'Cinzel', serif; font-size: 7px; letter-spacing: 0.35em; text-transform: uppercase; color: rgba(212,168,83,0.35); }
  .land-uname { font-family: 'Cormorant Garamond', serif; font-size: 0.95rem; color: rgba(229,217,190,0.75); font-style: italic; }

  .land-enter-btn {
    font-family: 'Cinzel', serif; font-size: 8.5px; letter-spacing: 0.32em;
    text-transform: uppercase; color: #0d1008;
    background: linear-gradient(135deg, #8a6520 0%, #d4a853 45%, #b8860b 100%);
    border: none; border-radius: 99px; padding: 0.55rem 1.2rem;
    cursor: pointer; font-weight: 600;
    box-shadow: 0 2px 16px rgba(212,168,83,0.25); transition: all 0.22s ease;
  }
  .land-enter-btn:hover { filter: brightness(1.1); transform: translateY(-1px); }

  .land-logout-btn {
    display: inline-flex; align-items: center; gap: 0.4rem;
    font-family: 'Cinzel', serif; font-size: 8px; letter-spacing: 0.3em;
    text-transform: uppercase; color: rgba(212,168,83,0.3);
    background: rgba(212,168,83,0.03); border: 1px solid rgba(212,168,83,0.1);
    border-radius: 99px; padding: 0.5rem 1rem; cursor: pointer; transition: all 0.22s ease;
  }
  .land-logout-btn:hover { color: rgba(200,80,80,0.85); border-color: rgba(200,80,80,0.25); background: rgba(200,80,80,0.05); }

  .land-hero {
    position: relative; z-index: 10;
    max-width: 1100px; margin: 0 auto;
    padding: 5rem 2rem 6rem;
    display: flex; flex-direction: column; align-items: center; text-align: center;
    animation: landFadeIn 0.9s ease forwards;
  }
  .land-badge {
    display: inline-flex; align-items: center; gap: 0.55rem;
    padding: 0.45rem 1.1rem;
    border: 1px solid rgba(212,168,83,0.18); border-radius: 99px;
    background: rgba(212,168,83,0.04);
    font-family: 'Cinzel', serif; font-size: 8px; letter-spacing: 0.38em;
    text-transform: uppercase; color: rgba(212,168,83,0.6); margin-bottom: 2.5rem;
  }
  .land-badge-dot { width: 5px; height: 5px; border-radius: 50%; background: rgba(212,168,83,0.5); }

  .land-h1 {
    font-family: 'Cinzel', serif; font-size: clamp(2.8rem, 7vw, 5.5rem);
    font-weight: 400; line-height: 1.08; letter-spacing: 0.02em;
    color: #e5d9be; margin-bottom: 1.8rem;
  }
  .land-h1 em { font-style: italic; color: #d4a853; font-family: 'Cormorant Garamond', serif; font-weight: 300; }

  .land-sub {
    max-width: 600px; font-size: 1.2rem; font-style: italic; font-weight: 300;
    color: rgba(229,217,190,0.42); line-height: 1.75; margin-bottom: 3rem; letter-spacing: 0.02em;
  }
  .land-cta {
    display: inline-flex; align-items: center; gap: 0.75rem;
    padding: 1.1rem 2.8rem; border-radius: 99px; border: none; cursor: pointer;
    background: linear-gradient(135deg, #8a6520 0%, #d4a853 45%, #b8860b 100%);
    color: #0d1008; font-family: 'Cinzel', serif; font-size: 10px;
    letter-spacing: 0.38em; text-transform: uppercase; font-weight: 600;
    box-shadow: 0 4px 32px rgba(212,168,83,0.3), 0 1px 0 rgba(255,240,180,0.3) inset;
    transition: all 0.25s ease;
  }
  .land-cta:hover { transform: translateY(-3px); box-shadow: 0 10px 48px rgba(212,168,83,0.45); filter: brightness(1.08); }
  .land-cta svg { transition: transform 0.25s ease; }
  .land-cta:hover svg { transform: translateX(4px); }

  .land-sep { width: 120px; height: 1px; margin: 4rem auto; background: linear-gradient(to right, transparent, rgba(212,168,83,0.25), transparent); }

  .land-stats {
    position: relative; z-index: 10;
    max-width: 1100px; margin: 0 auto; padding: 0 2rem 5rem;
    display: grid; grid-template-columns: repeat(3, 1fr); gap: 1px;
    border: 1px solid rgba(212,168,83,0.1); border-radius: 22px;
    overflow: hidden; background: rgba(212,168,83,0.08);
  }
  .land-stat { background: linear-gradient(160deg, rgba(18,22,14,0.97), rgba(10,14,10,0.97)); padding: 2rem; text-align: center; }
  .land-stat-val { font-family: 'Cinzel', serif; font-size: 2rem; color: #d4a853; margin-bottom: 0.3rem; }
  .land-stat-lbl { font-family: 'Cinzel', serif; font-size: 7.5px; letter-spacing: 0.38em; text-transform: uppercase; color: rgba(229,217,190,0.3); }

  .land-features {
    position: relative; z-index: 10;
    max-width: 1100px; margin: 0 auto; padding: 0 2rem 6rem;
    display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 1rem;
  }
  .land-feat-card {
    background: linear-gradient(160deg, rgba(18,22,14,0.95), rgba(10,14,10,0.95));
    border: 1px solid rgba(212,168,83,0.1); border-radius: 22px;
    padding: 2rem 1.8rem; text-align: left;
    transition: all 0.28s ease; cursor: default;
    animation: landGlow 5s ease-in-out infinite;
  }
  .land-feat-card:hover { border-color: rgba(212,168,83,0.28); transform: translateY(-4px); }
  .land-feat-icon {
    width: 44px; height: 44px; border-radius: 12px;
    border: 1px solid rgba(212,168,83,0.13); background: rgba(212,168,83,0.05);
    display: flex; align-items: center; justify-content: center; margin-bottom: 1.3rem;
  }
  .land-feat-title { font-family: 'Cinzel', serif; font-size: 0.75rem; letter-spacing: 0.28em; text-transform: uppercase; color: #e5d9be; margin-bottom: 0.6rem; }
  .land-feat-desc { font-size: 0.95rem; font-style: italic; font-weight: 300; color: rgba(229,217,190,0.35); line-height: 1.65; }

  .land-footer {
    position: relative; z-index: 10;
    border-top: 1px solid rgba(212,168,83,0.08); padding: 2rem; text-align: center;
    font-family: 'Cinzel', serif; font-size: 8px; letter-spacing: 0.5em;
    text-transform: uppercase; color: rgba(212,168,83,0.25);
  }

  .land-overlay { position: fixed; inset: 0; z-index: 100; background: rgba(4,6,4,0.85); backdrop-filter: blur(6px); animation: landOverIn 0.3s ease forwards; }
  .land-modal {
    position: fixed; z-index: 101;
    left: 50%; top: 50%; transform: translate(-50%, -50%);
    width: 92%; max-width: 420px;
    background: linear-gradient(160deg, rgba(18,22,14,0.98), rgba(10,14,10,0.98));
    border: 1px solid rgba(212,168,83,0.22); border-radius: 28px; padding: 2.8rem 2.6rem;
    animation: landModalIn 0.4s cubic-bezier(0.34,1.2,0.64,1) forwards;
    box-shadow: 0 0 0 1px rgba(212,168,83,0.04) inset, 0 40px 80px rgba(0,0,0,0.8);
  }
  .land-modal.shake { animation: landShake 0.4s ease; }

  .land-modal-head { text-align: center; margin-bottom: 2rem; }
  .land-modal-title { font-family: 'Cinzel', serif; font-size: 1.3rem; letter-spacing: 0.12em; color: #e5d9be; margin: 0.8rem 0 0.3rem; }
  .land-modal-sub { font-size: 0.88rem; font-style: italic; color: rgba(229,217,190,0.32); letter-spacing: 0.04em; }
  .land-modal-sep { height: 1px; margin: 1.4rem 0; background: linear-gradient(to right, transparent, rgba(212,168,83,0.18), transparent); }

  .land-tab-row { display: flex; margin-bottom: 1.8rem; border: 1px solid rgba(212,168,83,0.13); border-radius: 12px; overflow: hidden; }
  .land-tab { flex: 1; padding: 0.65rem; font-family: 'Cinzel', serif; font-size: 9px; letter-spacing: 0.3em; text-transform: uppercase; background: none; border: none; cursor: pointer; color: rgba(212,168,83,0.35); transition: all 0.2s; }
  .land-tab.active { background: rgba(212,168,83,0.1); color: #d4a853; }

  .land-field { margin-bottom: 0.9rem; position: relative; }
  .land-field-label { font-family: 'Cinzel', serif; font-size: 7.5px; letter-spacing: 0.35em; text-transform: uppercase; color: rgba(212,168,83,0.38); display: block; margin-bottom: 0.4rem; }
  .land-input {
    width: 100%; background: rgba(212,168,83,0.04); border: 1px solid rgba(212,168,83,0.13);
    border-radius: 13px; padding: 0.9rem 1.1rem; color: #e5d9be;
    font-family: 'Cormorant Garamond', serif; font-size: 1rem;
    outline: none; transition: all 0.2s; letter-spacing: 0.03em;
  }
  .land-input::placeholder { color: rgba(229,217,190,0.18); }
  .land-input:focus { border-color: rgba(212,168,83,0.38); background: rgba(212,168,83,0.07); box-shadow: 0 0 0 3px rgba(212,168,83,0.05); }
  .land-input.error { border-color: rgba(180,60,60,0.5); }
  .land-input-eye { position: absolute; right: 1rem; top: 50%; transform: translateY(30%); background: none; border: none; cursor: pointer; color: rgba(212,168,83,0.3); transition: color 0.2s; }
  .land-input-eye:hover { color: rgba(212,168,83,0.7); }

  .land-error-msg { font-family: 'Cinzel', serif; font-size: 8px; letter-spacing: 0.25em; color: rgba(200,80,80,0.8); text-align: center; margin-bottom: 0.8rem; animation: landShake 0.4s ease; }

  .land-modal-cta {
    width: 100%; border: none; border-radius: 50px; padding: 1rem;
    background: linear-gradient(135deg, #8a6520 0%, #d4a853 45%, #b8860b 100%);
    color: #0d1008; font-family: 'Cinzel', serif; font-size: 9.5px;
    letter-spacing: 0.38em; text-transform: uppercase; cursor: pointer;
    font-weight: 600; margin-top: 0.4rem;
    box-shadow: 0 4px 24px rgba(212,168,83,0.25), 0 1px 0 rgba(255,240,180,0.3) inset;
    transition: all 0.25s ease;
  }
  .land-modal-cta:hover { transform: translateY(-2px); box-shadow: 0 8px 32px rgba(212,168,83,0.4); filter: brightness(1.08); }
  .land-modal-cta:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }

  .land-close { position: absolute; top: 1.2rem; right: 1.4rem; background: none; border: none; cursor: pointer; color: rgba(212,168,83,0.25); transition: color 0.2s; }
  .land-close:hover { color: rgba(212,168,83,0.7); }

  .land-switch-txt { text-align: center; margin-top: 1.2rem; font-size: 0.85rem; font-style: italic; color: rgba(229,217,190,0.28); }
  .land-switch-link { color: rgba(212,168,83,0.55); background: none; border: none; cursor: pointer; font-family: 'Cormorant Garamond', serif; font-style: italic; font-size: 0.85rem; text-decoration: underline; transition: color 0.2s; }
  .land-switch-link:hover { color: #d4a853; }
`;

const Landing = () => {
  const navigate = useNavigate();

  const [loggedInUser, setLoggedInUser] = useState(null);
  const [showModal, setShowModal]       = useState(false);
  const [mode, setMode]                 = useState('signin');
  const [showPass, setShowPass]         = useState(false);
  const [error, setError]               = useState('');
  const [loading, setLoading]           = useState(false);
  const [shake, setShake]               = useState(false);
  const [form, setForm]                 = useState({ name: '', email: '', password: '', confirm: '' });

  useEffect(() => {
    const stored = localStorage.getItem('prakriti_user');
    if (stored) setLoggedInUser(JSON.parse(stored));
  }, []);

  const initials = loggedInUser?.name
    ? loggedInUser.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()
    : 'P';

  // ── LOGOUT — clears both user AND profile ──
  const logout = () => {
    localStorage.removeItem('prakriti_user');
    localStorage.removeItem('prakriti_profile');
    setLoggedInUser(null);
  };

  const openModal = (m = 'signin') => {
    setMode(m); setError('');
    setForm({ name: '', email: '', password: '', confirm: '' });
    setShowModal(true);
  };
  const closeModal = () => { setShowModal(false); setError(''); };

  const triggerShake = (msg) => {
    setError(msg); setShake(true);
    setTimeout(() => setShake(false), 450);
  };

  const handleSubmit = () => {
    setError('');
    const { name, email, password, confirm } = form;

    if (mode === 'register') {
      if (!name.trim())         return triggerShake('Please enter your name');
      if (!email.includes('@')) return triggerShake('Enter a valid email');
      if (password.length < 6) return triggerShake('Password must be 6+ characters');
      if (password !== confirm) return triggerShake('Passwords do not match');

      const existing = JSON.parse(localStorage.getItem('prakriti_users') || '[]');
      if (existing.find(u => u.email === email)) return triggerShake('Account already exists');

      setLoading(true);
      setTimeout(() => {
        const users = [...existing, { name, email, password }];
        localStorage.setItem('prakriti_users', JSON.stringify(users));
        const user = { name, email };
        localStorage.setItem('prakriti_user', JSON.stringify(user));
        // ── Always clear profile for new register → forces onboarding ──
        localStorage.removeItem('prakriti_profile');
        setLoggedInUser(user);
        setLoading(false);
        setShowModal(false);
        navigate('/onboarding'); // ← always onboarding for new users
      }, 900);

    } else {
      if (!email || !password) return triggerShake('Please fill all fields');

      const users = JSON.parse(localStorage.getItem('prakriti_users') || '[]');
      const match = users.find(u => u.email === email && u.password === password);
      if (!match) return triggerShake('Invalid email or password');

      setLoading(true);
      setTimeout(() => {
        const user = { name: match.name, email };
        localStorage.setItem('prakriti_user', JSON.stringify(user));
        setLoggedInUser(user);
        setLoading(false);
        setShowModal(false);
        // ── Returning users: skip onboarding if profile exists ──
        const hasProfile = localStorage.getItem('prakriti_profile');
        navigate(hasProfile ? '/dashboard' : '/onboarding');
      }, 900);
    }
  };

  const f = (k) => (e) => setForm(p => ({ ...p, [k]: e.target.value }));

  return (
    <div className="land-root">
      <style>{css}</style>

      <div className="land-mandala-bg"><BigMandala /></div>

      {PARTICLES.map(p => (
        <div key={p.id} className="land-particle" style={{
          width: p.size, height: p.size, left: `${p.left}%`, bottom: 0,
          background: p.color, opacity: 0.45,
          animationDuration: `${p.duration}s`, animationDelay: `${p.delay}s`,
        }}/>
      ))}

      {/* NAV */}
      <nav className="land-nav">
        <div className="land-logo">
          <div className="land-logo-mark">P</div>
          <span className="land-logo-text">Prakriti AI</span>
        </div>

        {!loggedInUser && (
          <button className="land-signin-btn" onClick={() => openModal('signin')}>
            Sign In
          </button>
        )}

        {loggedInUser && (
          <div className="land-nav-right">
            <div className="land-user-pill">
              <div className="land-avatar">{initials}</div>
              <div className="land-user-info">
                <span className="land-greeting">Namaste</span>
                <span className="land-uname">{loggedInUser.name}</span>
              </div>
            </div>
            <button className="land-enter-btn" onClick={() => {
              const hasProfile = localStorage.getItem('prakriti_profile');
              navigate(hasProfile ? '/dashboard' : '/onboarding');
            }}>
              Enter →
            </button>
            <button className="land-logout-btn" onClick={logout}>
              <LogOut size={11} /> Leave
            </button>
          </div>
        )}
      </nav>

      {/* HERO */}
      <main className="land-hero">
        <div className="land-badge">
          <span className="land-badge-dot"/>
          2026 Wellness Standard
          <span className="land-badge-dot"/>
        </div>

        <h1 className="land-h1">
          Ancient Wisdom.<br />
          <em>Artificially Intelligent.</em>
        </h1>

        <p className="land-sub">
          Discover your unique biological constitution — Prakriti. A personalized sanctuary
          of Ayurvedic remedies, climate-aware nutrition, and healing rooted in 5,000 years of wisdom.
        </p>

        {!loggedInUser ? (
          <button className="land-cta" onClick={() => openModal('register')}>
            Begin Your Journey <ArrowRight size={16} />
          </button>
        ) : (
          <button className="land-cta" onClick={() => {
            const hasProfile = localStorage.getItem('prakriti_profile');
            navigate(hasProfile ? '/dashboard' : '/onboarding');
          }}>
            Continue Your Journey <ArrowRight size={16} />
          </button>
        )}

        <div className="land-sep" />

        <div className="land-stats">
          <div className="land-stat">
            <div className="land-stat-val">3</div>
            <div className="land-stat-lbl">Sacred Doshas</div>
          </div>
          <div className="land-stat">
            <div className="land-stat-val">7</div>
            <div className="land-stat-lbl">Chakra Dimensions</div>
          </div>
          <div className="land-stat">
            <div className="land-stat-val">5K+</div>
            <div className="land-stat-lbl">Years of Wisdom</div>
          </div>
        </div>
      </main>

      {/* FEATURES */}
      <div className="land-features">
        <div className="land-feat-card">
          <div className="land-feat-icon"><Leaf size={20} style={{ color: '#7dba8a' }}/></div>
          <div className="land-feat-title">Dosha Analysis</div>
          <p className="land-feat-desc">Deep diagnostic engine utilizing Chakra psychometrics and bio-rhythm synchronization.</p>
        </div>
        <div className="land-feat-card">
          <div className="land-feat-icon"><Heart size={20} style={{ color: '#d4a853' }}/></div>
          <div className="land-feat-title">Voice Synthesis</div>
          <p className="land-feat-desc">Healing reminders delivered in the authentic voices of those who nurture your soul.</p>
        </div>
        <div className="land-feat-card">
          <div className="land-feat-icon"><Zap size={20} style={{ color: '#c07a3a' }}/></div>
          <div className="land-feat-title">Climate Nutrition</div>
          <p className="land-feat-desc">Live weather integration suggesting meals perfectly balanced for your current environment.</p>
        </div>
      </div>

      {/* FOOTER */}
      <footer className="land-footer">
        Balance · Harmony · Prakriti AI · {new Date().getFullYear()}
      </footer>

      {/* MODAL */}
      {showModal && (
        <>
          <div className="land-overlay" onClick={closeModal} />
          <div className={`land-modal${shake ? ' shake' : ''}`}>
            <button className="land-close" onClick={closeModal}><X size={17}/></button>

            <div className="land-modal-head">
              <MandalaIcon size={48} color="#d4a853" />
              <div className="land-modal-title">
                {mode === 'signin' ? 'Welcome Back' : 'Begin Your Journey'}
              </div>
              <div className="land-modal-sub">
                {mode === 'signin' ? 'Enter your sanctuary' : 'Create your sacred profile'}
              </div>
            </div>

            <div className="land-modal-sep" />

            <div className="land-tab-row">
              <button className={`land-tab${mode === 'signin' ? ' active' : ''}`}
                onClick={() => { setMode('signin'); setError(''); }}>
                Sign In
              </button>
              <button className={`land-tab${mode === 'register' ? ' active' : ''}`}
                onClick={() => { setMode('register'); setError(''); }}>
                Register
              </button>
            </div>

            {mode === 'register' && (
              <div className="land-field">
                <label className="land-field-label">Your Name</label>
                <input className="land-input" placeholder="e.g. Arjun Sharma"
                  value={form.name} onChange={f('name')} />
              </div>
            )}

            <div className="land-field">
              <label className="land-field-label">Email</label>
              <input className={`land-input${error ? ' error' : ''}`}
                type="email" placeholder="your@email.com"
                value={form.email} onChange={f('email')} />
            </div>

            <div className="land-field">
              <label className="land-field-label">Password</label>
              <input className={`land-input${error ? ' error' : ''}`}
                type={showPass ? 'text' : 'password'} placeholder="••••••••"
                value={form.password} onChange={f('password')}
                onKeyDown={e => e.key === 'Enter' && handleSubmit()}
              />
              <button className="land-input-eye" onClick={() => setShowPass(p => !p)}>
                {showPass ? <EyeOff size={15}/> : <Eye size={15}/>}
              </button>
            </div>

            {mode === 'register' && (
              <div className="land-field">
                <label className="land-field-label">Confirm Password</label>
                <input className="land-input" type="password" placeholder="••••••••"
                  value={form.confirm} onChange={f('confirm')}
                  onKeyDown={e => e.key === 'Enter' && handleSubmit()}
                />
              </div>
            )}

            {error && <div className="land-error-msg">{error}</div>}

            <button className="land-modal-cta" onClick={handleSubmit} disabled={loading}>
              {loading ? 'Entering...' : mode === 'signin' ? 'Enter Sanctuary' : 'Create Profile'}
            </button>

            <div className="land-switch-txt">
              {mode === 'signin' ? 'New here? ' : 'Already have a profile? '}
              <button className="land-switch-link"
                onClick={() => { setMode(mode === 'signin' ? 'register' : 'signin'); setError(''); }}>
                {mode === 'signin' ? 'Create your profile' : 'Sign in instead'}
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Landing;