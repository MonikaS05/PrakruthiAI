import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Cloud, Heart, Leaf, ArrowRight, PlayCircle,
  Target, ShieldPlus, User, Calendar, Flame, Trophy, LogOut
} from 'lucide-react';

const doshaData = {
  Vata:  { color: '#d4a853', glow: 'rgba(212,168,83,0.12)',  element: 'Vayu & Akasha' },
  Pitta: { color: '#c07a3a', glow: 'rgba(192,122,58,0.12)',  element: 'Agni & Jala'   },
  Kapha: { color: '#7dba8a', glow: 'rgba(125,186,138,0.12)', element: 'Prithvi & Jala' },
};

const MandalaIcon = ({ size = 36, color = '#d4a853' }) => (
  <svg width={size} height={size} viewBox="0 0 60 60"
    style={{ animation: 'pkSpin 20s linear infinite', flexShrink: 0 }}>
    <g transform="translate(30,30)">
      <circle r="27" fill="none" stroke={color} strokeWidth="0.7" opacity="0.7"/>
      <circle r="18" fill="none" stroke="#7dba8a" strokeWidth="0.5" opacity="0.5"/>
      <circle r="9"  fill="none" stroke={color} strokeWidth="0.7" opacity="0.7"/>
      <circle r="2.5" fill={color} opacity="0.6"/>
      {[0,45,90,135].map(a => (
        <ellipse key={a} rx="2.5" ry="18" transform={`rotate(${a})`}
          fill="none" stroke={color} strokeWidth="0.5" opacity="0.6"/>
      ))}
      <polygon points="0,-22 2.5,-2.5 22,0 2.5,2.5 0,22 -2.5,2.5 -22,0 -2.5,-2.5"
        fill="none" stroke="#7dba8a" strokeWidth="0.4" opacity="0.5"/>
    </g>
  </svg>
);

const BigMandala = () => (
  <svg viewBox="0 0 200 200" style={{ width:'100%', height:'100%', animation:'pkSpin 90s linear infinite' }}>
    <g transform="translate(100,100)">
      <circle r="96" fill="none" stroke="#d4a853" strokeWidth="0.35"/>
      <circle r="80" fill="none" stroke="#7dba8a" strokeWidth="0.25"/>
      <circle r="64" fill="none" stroke="#d4a853" strokeWidth="0.35"/>
      <circle r="48" fill="none" stroke="#7dba8a" strokeWidth="0.25"/>
      <circle r="32" fill="none" stroke="#d4a853" strokeWidth="0.35"/>
      <circle r="16" fill="none" stroke="#7dba8a" strokeWidth="0.25"/>
      {[0,30,60,90,120,150].map(a => (
        <ellipse key={a} rx="6" ry="44" transform={`rotate(${a})`}
          fill="none" stroke="#d4a853" strokeWidth="0.28"/>
      ))}
      {[0,22.5,45,67.5].map(a => (
        <polygon key={a} points="0,-92 7,-7 92,0 7,7 0,92 -7,7 -92,0 -7,-7"
          transform={`rotate(${a})`} fill="none" stroke="#7dba8a" strokeWidth="0.25"/>
      ))}
    </g>
  </svg>
);

const PARTICLES = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  size: Math.random() * 4 + 2,
  left: Math.random() * 100,
  delay: Math.random() * 14,
  duration: Math.random() * 8 + 9,
  color: i % 3 === 0 ? '#d4a853' : i % 3 === 1 ? '#7dba8a' : '#c07a3a',
}));

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&family=Cinzel:wght@400;500&display=swap');

  @keyframes pkSpin    { to { transform: rotate(360deg); } }
  @keyframes pkFloat   { 0%{transform:translateY(105vh) scale(0.4);opacity:0} 8%{opacity:0.6} 92%{opacity:0.25} 100%{transform:translateY(-10vh) scale(1);opacity:0} }
  @keyframes pkPulse   { 0%,100%{opacity:0.08} 50%{opacity:0.15} }
  @keyframes pkGlow    { 0%,100%{box-shadow:0 0 40px rgba(212,168,83,0.04)} 50%{box-shadow:0 0 70px rgba(212,168,83,0.09)} }
  @keyframes pkFadeIn  { from{opacity:0;transform:translateY(12px)} to{opacity:1;transform:translateY(0)} }

  .pk-dash {
    font-family:'Cormorant Garamond',Georgia,serif;
    min-height:100vh; width:100%; position:relative; overflow-x:hidden;
    background:radial-gradient(ellipse at 25% 15%, #0e1a0e 0%, #080b08 45%, #060809 100%);
    color:#e5d9be;
  }
  .pk-dash *, .pk-dash *::before, .pk-dash *::after { box-sizing:border-box; margin:0; padding:0; }

  .pk-mandala-bg {
    position:fixed; width:700px; height:700px;
    top:50%; left:50%; transform:translate(-50%,-50%);
    pointer-events:none; z-index:0;
    animation:pkPulse 7s ease-in-out infinite;
  }

  .pk-particle { position:fixed; border-radius:50%; pointer-events:none; z-index:0; bottom:0; animation:pkFloat linear infinite; }

  .pk-inner { position:relative; z-index:1; max-width:1200px; margin:0 auto; padding:1.5rem 1.5rem 4rem; }

  /* NAV */
  .pk-nav {
    display:flex; align-items:center; justify-content:space-between;
    padding-bottom:1.5rem; margin-bottom:2.5rem;
    border-bottom:1px solid rgba(212,168,83,0.1);
    animation:pkFadeIn 0.6s ease both;
  }
  .pk-nav-brand { display:flex; align-items:center; gap:0.9rem; }
  .pk-nav-logo {
    width:40px; height:40px; border-radius:50%;
    border:1px solid rgba(212,168,83,0.3);
    display:flex; align-items:center; justify-content:center;
    background:rgba(212,168,83,0.08);
  }
  .pk-nav-title { font-family:'Cinzel',serif; font-size:0.72rem; letter-spacing:0.38em; color:rgba(212,168,83,0.6); text-transform:uppercase; }

  /* NAV RIGHT */
  .pk-nav-right { display:flex; align-items:center; gap:1rem; }

  .pk-nav-weather { text-align:right; }
  .pk-nav-weather-label { font-family:'Cinzel',serif; font-size:8px; letter-spacing:0.35em; color:rgba(229,217,190,0.3); text-transform:uppercase; }
  .pk-nav-weather-val { font-size:0.88rem; color:rgba(229,217,190,0.6); font-style:italic; }

  /* User pill */
  .pk-user-pill {
    display:flex; align-items:center; gap:0.65rem;
    padding:0.4rem 1rem 0.4rem 0.4rem;
    border:1px solid rgba(212,168,83,0.15); border-radius:99px;
    background:rgba(212,168,83,0.04);
  }
  .pk-avatar {
    width:32px; height:32px; border-radius:50%;
    border:1px solid rgba(212,168,83,0.28);
    background:rgba(212,168,83,0.1);
    display:flex; align-items:center; justify-content:center;
    font-family:'Cinzel',serif; font-size:11px; color:#d4a853; flex-shrink:0;
  }
  .pk-user-info { display:flex; flex-direction:column; line-height:1.2; }
  .pk-greeting { font-family:'Cinzel',serif; font-size:7px; letter-spacing:0.35em; text-transform:uppercase; color:rgba(212,168,83,0.35); }
  .pk-uname { font-family:'Cormorant Garamond',serif; font-size:0.92rem; color:rgba(229,217,190,0.75); font-style:italic; }

  /* Logout button */
  .pk-logout-btn {
    display:inline-flex; align-items:center; gap:0.4rem;
    font-family:'Cinzel',serif; font-size:8px; letter-spacing:0.3em;
    text-transform:uppercase; color:rgba(212,168,83,0.3);
    background:rgba(212,168,83,0.03); border:1px solid rgba(212,168,83,0.1);
    border-radius:99px; padding:0.5rem 1rem; cursor:pointer; transition:all 0.22s ease;
  }
  .pk-logout-btn:hover { color:rgba(200,80,80,0.85); border-color:rgba(200,80,80,0.25); background:rgba(200,80,80,0.05); }

  /* GRID */
  .pk-grid { display:grid; grid-template-columns:1fr; gap:1.4rem; }
  @media(min-width:1024px){ .pk-grid { grid-template-columns: 360px 1fr; } }

  .pk-left  { display:flex; flex-direction:column; gap:1.4rem; }
  .pk-right { display:flex; flex-direction:column; gap:1.4rem; }

  /* CARD BASE */
  .pk-card {
    background:linear-gradient(145deg, rgba(18,22,14,0.95), rgba(10,14,10,0.95));
    border:1px solid rgba(212,168,83,0.14);
    border-radius:24px; padding:2rem;
    animation:pkGlow 6s ease-in-out infinite;
    transition:border-color 0.25s;
  }
  .pk-card:hover { border-color:rgba(212,168,83,0.28); }

  .pk-card-label { font-family:'Cinzel',serif; font-size:8px; letter-spacing:0.42em; color:rgba(212,168,83,0.45); text-transform:uppercase; margin-bottom:0.5rem; display:block; }
  .pk-dosha-name { font-family:'Cinzel',serif; font-size:3rem; line-height:1; margin:0.2rem 0 0.3rem; }
  .pk-dosha-el { font-family:'Cinzel',serif; font-size:9px; letter-spacing:0.38em; text-transform:uppercase; opacity:0.38; }
  .pk-card-body { font-size:0.9rem; font-style:italic; color:rgba(229,217,190,0.45); line-height:1.6; margin:0.9rem 0 1.4rem; }
  .pk-badge {
    display:inline-flex; align-items:center; gap:0.5rem;
    font-family:'Cinzel',serif; font-size:8px; letter-spacing:0.28em;
    color:rgba(212,168,83,0.45); text-transform:uppercase;
    background:rgba(212,168,83,0.06); border:1px solid rgba(212,168,83,0.12);
    padding:0.4rem 0.9rem; border-radius:50px;
  }

  .pk-vit-row { display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:0.8rem; }
  .pk-bmi-num { font-family:'Cinzel',serif; font-size:2.8rem; line-height:1; }
  .pk-bmi-icon { width:48px; height:48px; border-radius:14px; display:flex; align-items:center; justify-content:center; }

  .pk-sep { height:1px; background:linear-gradient(to right,transparent,rgba(212,168,83,0.18),transparent); margin:1.2rem 0; }

  /* FEATURE CARDS */
  .pk-feat {
    background:linear-gradient(145deg, rgba(18,22,14,0.95), rgba(10,14,10,0.95));
    border:1px solid rgba(212,168,83,0.12); border-radius:24px;
    padding:2rem; cursor:pointer; position:relative; overflow:hidden;
    transition:all 0.25s ease; display:flex; flex-direction:column; justify-content:space-between;
    min-height:180px;
  }
  .pk-feat:hover { border-color:rgba(212,168,83,0.3); transform:translateY(-2px); box-shadow:0 12px 40px rgba(0,0,0,0.5); }
  .pk-feat-tag { display:flex; align-items:center; gap:0.5rem; margin-bottom:0.9rem; }
  .pk-feat-taglabel { font-family:'Cinzel',serif; font-size:8px; letter-spacing:0.38em; text-transform:uppercase; }
  .pk-feat-title { font-family:'Cinzel',serif; font-size:1.35rem; letter-spacing:0.06em; color:#e5d9be; margin-bottom:0.3rem; }
  .pk-feat-sub { font-size:0.82rem; font-style:italic; color:rgba(229,217,190,0.35); }
  .pk-cta-link { display:flex; align-items:center; gap:0.5rem; font-family:'Cinzel',serif; font-size:8px; letter-spacing:0.3em; text-transform:uppercase; color:rgba(229,217,190,0.35); transition:color 0.2s; margin-top:1.5rem; }
  .pk-feat:hover .pk-cta-link { color:rgba(229,217,190,0.75); }
  .pk-feat-bg-icon { position:absolute; right:-20px; bottom:-20px; opacity:0.03; transition:opacity 0.5s; }
  .pk-feat:hover .pk-feat-bg-icon { opacity:0.07; }

  .pk-feat-row    { display:grid; grid-template-columns:1fr 1fr; gap:1.4rem; }
  .pk-feat-bottom { display:grid; grid-template-columns:1fr 1.5fr; gap:1.4rem; }
  @media(max-width:700px){ .pk-feat-row,.pk-feat-bottom { grid-template-columns:1fr; } }
`;

const getBmiAdvice = (val) => {
  if (val < 18.5) return "Inner Reacharge — Reacharge your body with grounding fats & warm nourishment.";
  if (val < 25)   return "Sama Deha — You are in a state of perfect Prakriti balance.";
  return "Flow Reset — Stimulate Agni with light movement & warming spices.";
};

const Dashboard = ({ userProfile }) => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem('prakriti_user');
    if (stored) setUser(JSON.parse(stored));
  }, []);

  const logout = () => {
    localStorage.removeItem('prakriti_user');
    localStorage.removeItem('prakriti_profile');
    navigate('/');
  };

  const initials = user?.name
    ? user.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()
    : 'P';

  const { dominant, bmi } = userProfile;
  const d = doshaData[dominant] || doshaData.Vata;
  const weather = {condition: 'Sunny', city: 'Bengaluru' };

  return (
    <div className="pk-dash">
      <style>{css}</style>

      <div className="pk-mandala-bg"><BigMandala /></div>

      {PARTICLES.map(p => (
        <div key={p.id} className="pk-particle" style={{
          width:p.size, height:p.size, left:`${p.left}%`,
          background:p.color,
          animationDuration:`${p.duration}s`,
          animationDelay:`${p.delay}s`,
        }}/>
      ))}

      <div className="pk-inner">

        {/* NAV */}
        <nav className="pk-nav">
          <div className="pk-nav-brand">
            <div className="pk-nav-logo"><MandalaIcon size={24} color="#f2b312"/></div>
            <span className="pk-nav-title">Prakriti AI &nbsp;|&nbsp; Antaranga</span>
          </div>

          <div className="pk-nav-right">
            {/* Weather */}
            <div className="pk-nav-weather">
              <div className="pk-nav-weather-label">Vayu Sthiti</div>
              <div className="pk-nav-weather-val">{weather.condition} · {weather.city}</div>
            </div>

            {/* User pill */}
            {user && (
              <div className="pk-user-pill">
                <div className="pk-avatar">{initials}</div>
                <div className="pk-user-info">
                  <span className="pk-greeting">Namaste</span>
                  <span className="pk-uname">{user.name}</span>
                </div>
              </div>
            )}

            {/* Logout */}
            <button className="pk-logout-btn" onClick={logout}>
              <LogOut size={11} /> Leave
            </button>
          </div>
        </nav>

        {/* GRID */}
        <div className="pk-grid">

          {/* LEFT */}
          <div className="pk-left">

            {/* Prakriti Identity */}
            <div className="pk-card">
              <div style={{display:'flex',alignItems:'center',gap:'0.8rem',marginBottom:'1rem'}}>
                <MandalaIcon size={40} color={d.color}/>
                <div>
                  <span className="pk-card-label">Svabhava — Mula Prakriti</span>
                  <div className="pk-dosha-name" style={{color:d.color}}>{dominant}</div>
                  <div className="pk-dosha-el" style={{color:d.color}}>{d.element}</div>
                </div>
              </div>
              <div className="pk-sep"/>
              <p className="pk-card-body">
                Your Prakriti is governed by <em>{dominant}</em>. This Dosha shapes your Dhatu, Agni, and the rhythms of your Manas & Sharira.
              </p>
              <span className="pk-badge">
                <Calendar size={10} color="rgba(235,190,28,0.5)"/>
                Aaj ka Samkalpa — Synced
              </span>
            </div>

            {/* Vitality / BMI */}
            <div className="pk-card">
              <span className="pk-card-label">Deha Bala — Sharira Soochak</span>
              <div className="pk-vit-row">
                <div>
                  <div className="pk-bmi-num" style={{color:d.color}}>{bmi}</div>
                  <div style={{fontFamily:"'Cinzel',serif",fontSize:'8px',letterSpacing:'0.3em',color:'rgba(229,217,190,0.35)',textTransform:'uppercase',marginTop:'0.3rem'}}>
                    Kaaya Mana Soochi
                  </div>
                </div>
                <div className="pk-bmi-icon" style={{background:d.glow}}>
                  <Heart size={22} color={d.color}/>
                </div>
              </div>
              <div className="pk-sep"/>
              <p className="pk-card-body" style={{margin:0}}>{getBmiAdvice(bmi)}</p>
            </div>
          </div>

          {/* RIGHT */}
          <div className="pk-right">

            <div className="pk-feat-row">
              <div className="pk-feat" onClick={() => navigate('/yoga')}>
                <div>
                  <div className="pk-feat-tag">
                    <Target size={14} color="#d4a853"/>
                    <span className="pk-feat-taglabel" style={{color:'#d4a853'}}>Abhyasa</span>
                  </div>
                  <div className="pk-feat-title">Yoga Sthana</div>
                  <div className="pk-feat-sub">Vyaktigat Asana Krama</div>
                </div>
                <span className="pk-cta-link">Begin Journey <ArrowRight size={11}/></span>
                <PlayCircle className="pk-feat-bg-icon" size={150} color="#d4a853"/>
              </div>

              <div className="pk-feat" onClick={() => navigate('/remedies')}>
                <div>
                  <div className="pk-feat-tag">
                    <ShieldPlus size={14} color="#d4a853"/>
                    <span className="pk-feat-taglabel" style={{color:'#d4a853'}}>Chikitsa</span>
                  </div>
                  <div className="pk-feat-title">Aushadhi Kendra</div>
                  <div className="pk-feat-sub">Roga Nidana & Upchara</div>
                </div>
                <span className="pk-cta-link">Lakshan view <ArrowRight size={11}/></span>
                <Leaf className="pk-feat-bg-icon" size={150} color="#d4a853"/>
              </div>
            </div>

            <div className="pk-feat-bottom">
              <div className="pk-feat" onClick={() => navigate('/nutrition')}>
                <div>
                  <div className="pk-feat-tag">
                    <Cloud size={14} color="#d4a853"/>
                    <span className="pk-feat-taglabel" style={{color:'#d4a853'}}>Ahara</span>
                  </div>
                  <div className="pk-feat-title">Pathya Hub</div>
                  <div className="pk-feat-sub">Light Body Feed</div>
                </div>
                <span className="pk-cta-link">Unlock Pathya <ArrowRight size={11}/></span>
                <Cloud className="pk-feat-bg-icon" size={130} color="#c07a3a"/>
              </div>

              <div className="pk-feat" onClick={() => navigate('/zen')} style={{borderColor:'rgba(212,168,83,0.2)'}}>
                <div>
                  <div className="pk-feat-tag">
                    <Flame size={14} color="#d4a853" style={{animation:'pkPulse 2s ease-in-out infinite'}}/>
                    <span className="pk-feat-taglabel" style={{color:'#fab426'}}>Niyama</span>
                  </div>
                  <div className="pk-feat-title">Simple Discipline</div>
                  <div className="pk-feat-sub">Dainik {dominant} Abhyas — Flow Balance</div>
                </div>
                <span className="pk-cta-link">Follow Routine <ArrowRight size={11}/></span>
                <Trophy className="pk-feat-bg-icon" size={180} color="#d4a853"/>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;