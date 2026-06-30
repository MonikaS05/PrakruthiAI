import React, { useState, useEffect, useRef } from 'react';
import { chakraQuestions } from '../data/questions';
// Added Volume icons for the mute button
import { Volume2, VolumeX } from 'lucide-react';

const chakraPositions = [
  { top: '83%' }, { top: '72%' }, { top: '61%' },
  { top: '50%' }, { top: '33%' }, { top: '20%' }, { top: '7%' }
];

const doshaData = {
  Vata: {
    color: '#d4a853', light: 'rgba(212,168,83,0.15)',
    symbol: 'ether', element: 'Air & Ether',
    traits: 'Creative, quick-minded, light frame, full of life energy.',
  },
  Pitta: {
    color: '#c07a3a', light: 'rgba(192,122,58,0.15)',
    symbol: 'fire', element: 'Fire & Water',
    traits: 'Sharp intellect, strong digestion, driven and precise.',
  },
  Kapha: {
    color: '#7dba8a', light: 'rgba(125,186,138,0.15)',
    symbol: 'earth', element: 'Earth & Water',
    traits: 'Grounded, loyal, calm endurance, nurturing presence.',
  },
};

const bmiCategory = (bmi) =>
  bmi < 18.5 ? 'Underweight' : bmi < 25 ? 'Balanced' : 'Overweight';

const personalizedMessage = (dosha, cat) => ({
  Vata: {
    Underweight: 'Your Vata nature burns bright — anchor it with warm sesame oils, heavy grains, and a sunrise routine that calms the wind within.',
    Balanced: 'You are beautifully aligned. Your Vata vitality flows freely — honour it with consistency, warmth, and gentle creative expression.',
    Overweight: 'Introduce warm ginger teas, light movement, and reduce cold heavy foods to rekindle your inner spark.',
  },
  Pitta: {
    Underweight: 'Your Pitta fire burns faster than it replenishes. Nourish with cooling, protein-rich meals — coconut, sweet fruits, and restful sleep.',
    Balanced: 'Your inner fire is perfectly tended. Cooling herbs, moderate exercise, and moments of stillness will sustain your brilliance.',
    Overweight: "Embrace bitter greens, cooling dairy, and evening walks to restore your sharp Pitta clarity.",
  },
  Kapha: {
    Underweight: 'Focus on warm, oily, protein-rich foods — ghee, nuts, and hearty stews will restore your Kapha strength.',
    Balanced: 'Your Kapha nature is in full bloom — steady, strong, serene. Keep energy flowing with movement and vibrant spiced meals.',
    Overweight: 'Energise with pungent spices, vigorous morning exercise, and light stimulating meals to ignite your natural vitality.',
  },
}[dosha]?.[cat] || 'Your unique constitution holds ancient wisdom. Honour your nature with mindful nourishment.');

const chakraColors = ['#ef4444','#f97316','#eab308','#22c55e','#3b82f6','#8b5cf6','#ec4899'];

const PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  size: Math.random() * 5 + 3,
  left: Math.random() * 100,
  delay: Math.random() * 12,
  duration: Math.random() * 8 + 8,
  color: i % 3 === 0 ? '#d4a853' : i % 3 === 1 ? '#7dba8a' : '#c07a3a',
}));

const MandalaIcon = ({ size = 48, color = '#d4a853', speed = '20s' }) => (
  <svg width={size} height={size} viewBox="0 0 60 60" style={{ animation: `prakritiSpin ${speed} linear infinite` }}>
    <g transform="translate(30,30)">
      <circle r="28" fill="none" stroke={color} strokeWidth="0.7" opacity="0.8"/>
      <circle r="19" fill="none" stroke="#7dba8a" strokeWidth="0.5" opacity="0.6"/>
      <circle r="10" fill="none" stroke={color} strokeWidth="0.7" opacity="0.8"/>
      <circle r="3" fill={color} opacity="0.6"/>
      {[0,45,90,135].map(a => (
        <ellipse key={a} rx="3" ry="19" transform={`rotate(${a})`} fill="none" stroke={color} strokeWidth="0.5" opacity="0.7"/>
      ))}
      <polygon points="0,-23 3,-3 23,0 3,3 0,23 -3,3 -23,0 -3,-3" fill="none" stroke="#7dba8a" strokeWidth="0.5" opacity="0.6"/>
    </g>
  </svg>
);

const BigMandala = () => (
  <svg viewBox="0 0 200 200" style={{ width:'100%', height:'100%', animation:'prakritiSpin 80s linear infinite' }}>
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
      {[15,75,135].map(a => (
        <line key={a} x1="0" y1="-96" x2="0" y2="96" transform={`rotate(${a})`} stroke="#d4a853" strokeWidth="0.2" opacity="0.5"/>
      ))}
    </g>
  </svg>
);

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&family=Cinzel:wght@400;500&display=swap');
  @keyframes prakritiSpin { to { transform: rotate(360deg); } }
  @keyframes prakritiFloat { 0%{transform:translateY(105vh) scale(0.5);opacity:0} 8%{opacity:0.7} 92%{opacity:0.3} 100%{transform:translateY(-10vh) scale(1);opacity:0} }
  @keyframes prakritiIn { 0%{opacity:0;transform:translate(-50%,-50%) scale(0.93) translateY(16px)} 100%{opacity:1;transform:translate(-50%,-50%) scale(1) translateY(0)} }
  @keyframes prakritiOut { 0%{opacity:1;transform:translate(-50%,-50%) scale(1)} 100%{opacity:0;transform:translate(-50%,-50%) scale(0.95) translateY(-10px)} }
  @keyframes prakritiGlow { 0%,100%{box-shadow:0 0 60px rgba(212,168,83,0.06),0 0 120px rgba(125,186,138,0.03)} 50%{box-shadow:0 0 80px rgba(212,168,83,0.1),0 0 160px rgba(125,186,138,0.05)} }
  @keyframes prakritiPulse { 0%,100%{opacity:0.12} 50%{opacity:0.2} }

  .pk-root {
    font-family:'Cormorant Garamond',Georgia,serif;
    min-height:100vh; width:100%; overflow:hidden;
    position:relative; display:flex; align-items:center; justify-content:center;
    background: radial-gradient(ellipse at 30% 20%, #0f1a10 0%, #080b08 40%, #06090a 100%);
  }
  .pk-root *,.pk-root *::before,.pk-root *::after{box-sizing:border-box;margin:0;padding:0}

  .pk-mandala-bg {
    position:absolute; width:660px; height:660px;
    top:50%; left:50%; transform:translate(-50%,-50%);
    opacity:0.11; pointer-events:none;
    animation:prakritiPulse 6s ease-in-out infinite;
  }

  .pk-particle {
    position:absolute; border-radius:50%;
    animation:prakritiFloat linear infinite;
    pointer-events:none; bottom:0;
  }

  .pk-card {
    position:fixed; z-index:50;
    width:92%; max-width:460px;
    left:50%; top:50%; transform:translate(-50%,-50%);
    background:linear-gradient(160deg, rgba(18,22,14,0.97) 0%, rgba(10,14,10,0.97) 100%);
    border:1px solid rgba(212,168,83,0.22);
    border-radius:28px; padding:2.8rem 2.6rem;
    animation:prakritiGlow 5s ease-in-out infinite;
    box-shadow: 0 0 0 1px rgba(212,168,83,0.04) inset, 0 40px 80px rgba(0,0,0,0.7);
  }
  .pk-card.in  { animation:prakritiIn  0.5s cubic-bezier(0.34,1.3,0.64,1) forwards, prakritiGlow 5s 0.5s ease-in-out infinite; }
  .pk-card.out { animation:prakritiOut 0.3s ease forwards; }

  .pk-header { text-align:center; margin-bottom:1.6rem; }
  .pk-mandala-wrap { display:flex; justify-content:center; margin-bottom:0.8rem; }
  .pk-chakra-tag { font-family:'Cinzel',serif; font-size:9px; letter-spacing:0.45em; color:rgba(212,168,83,0.55); text-transform:uppercase; }

  .pk-sep { width:100%; height:1px; background:linear-gradient(to right,transparent,rgba(212,168,83,0.2),transparent); margin:1.2rem 0; }

  .pk-prog-wrap { display:flex; align-items:center; gap:0.7rem; margin-bottom:0.6rem; }
  .pk-prog-bg { flex:1; height:1.5px; background:rgba(212,168,83,0.1); border-radius:99px; overflow:hidden; }
  .pk-prog-fill { height:100%; border-radius:99px; background:linear-gradient(to right,#4a7c59,#7dba8a,#d4a853); transition:width 0.55s ease; }
  .pk-prog-lbl { font-family:'Cinzel',serif; font-size:8px; letter-spacing:0.25em; color:rgba(212,168,83,0.38); }

  .pk-q { font-size:1.35rem; font-weight:300; color:#e5d9be; line-height:1.58; text-align:center; margin-bottom:2rem; letter-spacing:0.01em; }

  .pk-opt {
    display:flex; align-items:center; gap:0.85rem; width:100%;
    background:rgba(212,168,83,0.03); border:1px solid rgba(212,168,83,0.1);
    border-radius:13px; padding:0.95rem 1.2rem;
    color:rgba(229,217,190,0.58); font-family:'Cormorant Garamond',serif;
    font-size:1.05rem; text-align:left; cursor:pointer;
    transition:all 0.22s ease; margin-bottom:0.6rem;
  }
  .pk-opt-dot { width:5px; height:5px; border-radius:50%; background:rgba(212,168,83,0.25); flex-shrink:0; transition:all 0.22s ease; }
  .pk-opt:hover { background:rgba(212,168,83,0.08); border-color:rgba(212,168,83,0.3); color:#e5d9be; transform:translateX(5px); }
  .pk-opt:hover .pk-opt-dot { background:#d4a853; box-shadow:0 0 8px rgba(212,168,83,0.6); }
  .pk-opt:last-child { margin-bottom:0; }

  .pk-input {
    width:100%; background:rgba(212,168,83,0.04); border:1px solid rgba(212,168,83,0.14);
    border-radius:13px; padding:1rem 1.3rem; color:#e5d9be;
    font-family:'Cormorant Garamond',serif; font-size:1.1rem;
    outline:none; transition:all 0.2s; margin-bottom:0.8rem; letter-spacing:0.03em;
  }
  .pk-input::placeholder { color:rgba(229,217,190,0.22); }
  .pk-input:focus { border-color:rgba(212,168,83,0.4); background:rgba(212,168,83,0.07); box-shadow:0 0 0 3px rgba(212,168,83,0.05); }
  .pk-input::-webkit-inner-spin-button { -webkit-appearance:none; }

  .pk-cta {
    width:100%; border:none; border-radius:50px; padding:1.05rem;
    background:linear-gradient(135deg, #8a6520 0%, #d4a853 45%, #b8860b 100%);
    color:#0d1008; font-family:'Cinzel',serif; font-size:10px;
    letter-spacing:0.38em; text-transform:uppercase; cursor:pointer;
    transition:all 0.25s ease; margin-top:0.5rem;
    box-shadow:0 4px 24px rgba(212,168,83,0.25), 0 1px 0 rgba(255,240,180,0.3) inset;
    font-weight:600;
  }
  .pk-cta:hover { transform:translateY(-2px); box-shadow:0 8px 32px rgba(212,168,83,0.4); filter:brightness(1.08); }

  .pk-sec-title { font-family:'Cinzel',serif; font-size:1rem; letter-spacing:0.3em; color:rgba(212,168,83,0.75); text-transform:uppercase; text-align:center; margin-bottom:0.3rem; }
  .pk-sec-sub { font-size:0.9rem; color:rgba(229,217,190,0.35); font-style:italic; text-align:center; margin-bottom:1.8rem; }

  .pk-dosha-name { font-family:'Cinzel',serif; font-size:2.9rem; line-height:1; margin:0.25rem 0 0.3rem; }
  .pk-dosha-el { font-family:'Cinzel',serif; font-size:0.7rem; letter-spacing:0.42em; text-transform:uppercase; opacity:0.4; }
  .pk-traits { font-size:0.88rem; color:rgba(229,217,190,0.4); font-style:italic; margin-top:0.5rem; line-height:1.5; }

  .pk-stat-grid { display:grid; grid-template-columns:1fr 1fr; gap:0.7rem; margin:1.4rem 0; }
  .pk-stat-box { background:rgba(212,168,83,0.05); border:1px solid rgba(212,168,83,0.1); border-radius:16px; padding:1rem; text-align:center; }
  .pk-stat-lbl { font-family:'Cinzel',serif; font-size:8px; letter-spacing:0.38em; color:rgba(229,217,190,0.3); text-transform:uppercase; margin-bottom:0.45rem; }
  .pk-stat-val { font-family:'Cinzel',serif; font-size:1.5rem; color:#e5d9be; line-height:1; }

  .pk-wisdom { background:rgba(212,168,83,0.04); border:1px solid rgba(212,168,83,0.15); border-radius:16px; padding:1.3rem 1.5rem; margin-bottom:1.4rem; }
  .pk-wisdom p { font-size:0.97rem; font-style:italic; color:rgba(229,217,190,0.65); line-height:1.68; font-weight:300; }

  .pk-scroll { max-height:88vh; overflow-y:auto; scrollbar-width:none; }
  .pk-scroll::-webkit-scrollbar { display:none; }

  .pk-spine { position:absolute; right:7%; top:0; bottom:0; width:2px; z-index:2; }
  .pk-spine-line { position:absolute; top:7%; bottom:5%; left:50%; transform:translateX(-50%); width:1px; background:linear-gradient(to bottom,transparent,rgba(212,168,83,0.18) 20%,rgba(125,186,138,0.18) 80%,transparent); }
  .pk-cdot { position:absolute; left:50%; transform:translate(-50%,-50%); width:8px; height:8px; border-radius:50%; border:1.5px solid; transition:all 0.4s ease; }
  .pk-cdot.active { width:13px; height:13px; box-shadow:0 0 10px currentColor; }
  .pk-cdot.done { opacity:0.45; }
`;

export default function Onboarding({ onComplete }) {
  // ── AUDIO CORE ──
  const audioRef = useRef(new Audio('/audio/om-mantra.mp3'));
  const [isMuted, setIsMuted] = useState(false);

  const [step, setStep]           = useState(0);
  const [answers, setAnswers]     = useState([]);
  const [phase, setPhase]         = useState('in');
  const [showStats, setShowStats] = useState(false);
  const [bodyStats, setBodyStats] = useState({ height: '', weight: '' });
  const [result, setResult]       = useState(null);

  useEffect(() => { setPhase('in'); }, [step]);

  // Handle Audio Mute/Unmute
  useEffect(() => {
    const audio = audioRef.current;
    audio.loop = true;
    audio.volume = 0.4;
    audio.muted = isMuted;
    
    return () => {
      audio.pause();
      audio.currentTime = 0;
    };
  }, [isMuted]);

  const handleAnswer = (value) => {
    // Play audio on first user interaction
    audioRef.current.play().catch(() => {});

    if (phase === 'out') return;
    setPhase('out');
    const next = [...answers, value];
    setAnswers(next);
    setTimeout(() => {
      if (step < chakraQuestions.length - 1) setStep(s => s + 1);
      else setShowStats(true);
    }, 320);
  };

  const calculateFinal = () => {
    if (!bodyStats.height || !bodyStats.weight) return;
    const count = { Vata: 0, Pitta: 0, Kapha: 0 };
    answers.forEach(a => { if (count[a] !== undefined) count[a]++; });
    const dominant = Object.keys(count).reduce((a, b) => count[a] >= count[b] ? a : b);
    const h = bodyStats.height / 100;
    const bmi = (bodyStats.weight / (h * h)).toFixed(1);
    setResult({ dominant, bmi });
    setShowStats(false);
  };

  const currentQ = chakraQuestions[step] || chakraQuestions[0];
  const pct = (step / chakraQuestions.length) * 100;

  return (
    <div className="pk-root">
      <style>{css}</style>

      {/* Mute Toggle Button */}
      <button 
        onClick={() => setIsMuted(!isMuted)}
        style={{
          position: 'fixed',
          top: '24px',
          right: '24px',
          zIndex: 100,
          background: 'rgba(212,168,83,0.05)',
          border: '1px solid rgba(212,168,83,0.15)',
          borderRadius: '50%',
          width: '44px',
          height: '44px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          color: '#d4a853',
          backdropFilter: 'blur(8px)',
          transition: 'all 0.3s ease'
        }}
        className="hover:bg-white/10"
      >
        {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
      </button>

      {/* Big mandala background */}
      <div className="pk-mandala-bg"><BigMandala /></div>

      {/* Floating particles */}
      {PARTICLES.map(p => (
        <div key={p.id} className="pk-particle" style={{
          width: p.size, height: p.size,
          left: `${p.left}%`,
          background: p.color,
          animationDuration: `${p.duration}s`,
          animationDelay: `${p.delay}s`,
          opacity: 0.5,
        }} />
      ))}

      {/* Chakra spine */}
      {!showStats && !result && (
        <div className="pk-spine">
          <div className="pk-spine-line" />
          {chakraQuestions.map((_, i) => (
            <div key={i} className={`pk-cdot${i === step ? ' active' : ''}${i < step ? ' done' : ''}`}
              style={{
                top: chakraPositions[i]?.top || '50%',
                color: chakraColors[i],
                borderColor: chakraColors[i],
                backgroundColor: i < step ? chakraColors[i] : 'transparent',
              }}
            />
          ))}
        </div>
      )}

      {/* Question card */}
      {!showStats && !result && (
        <div className={`pk-card ${phase === 'in' ? 'in' : 'out'}`}>
          <div className="pk-header">
            <div className="pk-mandala-wrap">
              <MandalaIcon size={52} color={currentQ.color || '#d4a853'} />
            </div>
            <div className="pk-chakra-tag">{currentQ.chakra}</div>
          </div>
          <div className="pk-prog-wrap">
            <div className="pk-prog-bg"><div className="pk-prog-fill" style={{ width: `${pct}%` }} /></div>
            <span className="pk-prog-lbl">{step + 1}/{chakraQuestions.length}</span>
          </div>
          <div className="pk-sep" />
          <p className="pk-q">{currentQ.question}</p>
          {currentQ.options.map((opt, i) => (
            <button key={i} className="pk-opt" onClick={() => handleAnswer(opt.value)}>
              <span className="pk-opt-dot" />
              {opt.text}
            </button>
          ))}
        </div>
      )}

      {/* Body metrics */}
      {showStats && !result && (
        <div className="pk-card in">
          <div className="pk-header">
            <div className="pk-mandala-wrap"><MandalaIcon size={52} /></div>
          </div>
          <p className="pk-sec-title">Body Metrics</p>
          <p className="pk-sec-sub">Help us understand your physical vessel</p>
          <input type="number" className="pk-input" placeholder="Height (cm)" value={bodyStats.height} onChange={e => setBodyStats({ ...bodyStats, height: e.target.value })} />
          <input type="number" className="pk-input" placeholder="Weight (kg)" value={bodyStats.weight} onChange={e => setBodyStats({ ...bodyStats, weight: e.target.value })} />
          <button className="pk-cta" onClick={calculateFinal}>Reveal My Prakriti</button>
        </div>
      )}

      {/* Result */}
      {result && (() => {
        const d = doshaData[result.dominant];
        const cat = bmiCategory(parseFloat(result.bmi));
        return (
          <div className="pk-card in pk-scroll" style={{ maxWidth: 500 }}>
            <div className="pk-header">
              <div className="pk-mandala-wrap"><MandalaIcon size={56} color={d.color} speed="12s" /></div>
              <div className="pk-dosha-name" style={{ color: d.color }}>{result.dominant}</div>
              <div className="pk-dosha-el" style={{ color: d.color }}>{d.element}</div>
              <p className="pk-traits">{d.traits}</p>
            </div>
            <div className="pk-sep" />
            <div className="pk-stat-grid">
              <div className="pk-stat-box">
                <div className="pk-stat-lbl">BMI Index</div>
                <div className="pk-stat-val">{result.bmi}</div>
              </div>
              <div className="pk-stat-box">
                <div className="pk-stat-lbl">Constitution</div>
                <div className="pk-stat-val" style={{ fontSize: '1rem', paddingTop: '0.3rem', color: d.color }}>{cat}</div>
              </div>
            </div>
            <div className="pk-wisdom">
              <p>"{personalizedMessage(result.dominant, cat)}"</p>
            </div>
            <button className="pk-cta" onClick={() => {
              audioRef.current.pause();
              onComplete && onComplete(result);
            }}>
              Enter Your Sanctuary
            </button>
          </div>
        );
      })()}
    </div>
  );
}