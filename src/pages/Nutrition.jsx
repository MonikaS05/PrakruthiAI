import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft, Leaf, Utensils, Mic, Volume2,
  MessageSquareHeart, Play, CloudSun, Droplets, Wind
} from 'lucide-react';

const MandalaIcon = ({ size = 44, color = '#d4a853' }) => (
  <svg width={size} height={size} viewBox="0 0 60 60"
    style={{ animation: 'nutSpin 25s linear infinite', display: 'block', flexShrink: 0 }}>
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

  @keyframes nutSpin   { to { transform: rotate(360deg); } }
  @keyframes nutGlow   { 0%,100%{box-shadow:0 0 60px rgba(212,168,83,0.05),0 40px 80px rgba(0,0,0,0.6)} 50%{box-shadow:0 0 90px rgba(212,168,83,0.1),0 40px 80px rgba(0,0,0,0.6)} }
  @keyframes nutFadeIn { from{opacity:0;transform:translateY(12px)} to{opacity:1;transform:translateY(0)} }

  .nut-root {
    font-family: 'Cormorant Garamond', Georgia, serif;
    min-height: 100vh;
    background: radial-gradient(ellipse at 30% 20%, #0f1a10 0%, #080b08 40%, #06090a 100%);
    color: #e5d9be;
    padding: 2.5rem 1.8rem;
  }
  .nut-root *, .nut-root *::before, .nut-root *::after { box-sizing: border-box; margin: 0; padding: 0; }

  /* Header */
  .nut-header {
    display: flex; justify-content: space-between; align-items: center;
    max-width: 1100px; margin: 0 auto 2.5rem;
    padding-bottom: 1.8rem;
    border-bottom: 1px solid rgba(212,168,83,0.08);
  }
  .nut-back {
    display: inline-flex; align-items: center; gap: 0.5rem;
    font-family: 'Cinzel', serif; font-size: 9px; letter-spacing: 0.42em;
    text-transform: uppercase; color: rgba(212,168,83,0.4);
    background: none; border: none; cursor: pointer; transition: color 0.2s;
  }
  .nut-back:hover { color: rgba(212,168,83,0.85); }

  .nut-env-tag {
    display: flex; align-items: center; gap: 0.8rem;
    padding: 0.65rem 1.3rem;
    border: 1px solid rgba(212,168,83,0.13);
    border-radius: 99px;
    background: rgba(212,168,83,0.03);
  }
  .nut-env-label {
    font-family: 'Cinzel', serif; font-size: 7.5px; letter-spacing: 0.38em;
    text-transform: uppercase; color: rgba(212,168,83,0.4); display: block;
  }
  .nut-env-val {
    font-size: 0.85rem; color: rgba(229,217,190,0.65); letter-spacing: 0.06em;
  }

  /* Main grid */
  .nut-main {
    display: grid; grid-template-columns: 1fr;
    gap: 1.6rem; max-width: 1100px; margin: 0 auto;
  }
  @media (min-width: 960px) {
    .nut-main { grid-template-columns: 7fr 5fr; }
  }

  /* Card base */
  .nut-card {
    background: linear-gradient(160deg, rgba(18,22,14,0.96), rgba(10,14,10,0.96));
    border: 1px solid rgba(212,168,83,0.13); border-radius: 24px;
    padding: 2rem 2.2rem; position: relative; overflow: hidden;
    animation: nutGlow 5s ease-in-out infinite;
  }

  .nut-sep {
    width: 100%; height: 1px;
    background: linear-gradient(to right, transparent, rgba(212,168,83,0.16), transparent);
    margin: 1.4rem 0;
  }

  /* Meal hub */
  .nut-hub-top {
    display: flex; justify-content: space-between; align-items: flex-start;
    margin-bottom: 1.8rem;
  }
  .nut-hub-title {
    font-family: 'Cinzel', serif; font-size: 2rem; font-weight: 400;
    letter-spacing: 0.08em; color: #e5d9be; margin-bottom: 0.3rem;
  }
  .nut-hub-sub {
    font-family: 'Cinzel', serif; font-size: 8px; letter-spacing: 0.38em;
    text-transform: uppercase; color: rgba(212,168,83,0.38);
  }
  .nut-hub-icon {
    padding: 0.8rem; border-radius: 14px;
    border: 1px solid rgba(212,168,83,0.13);
    background: rgba(212,168,83,0.04);
    color: #d4a853; flex-shrink: 0;
  }

  .nut-meal-heading {
    font-size: 1.25rem; font-style: italic;
    color: rgba(229,217,190,0.55); margin-bottom: 1.2rem;
  }
  .nut-meal-heading span { color: #d4a853; font-style: normal; }

  .nut-meal-list { display: flex; flex-direction: column; gap: 0.55rem; }
  .nut-meal-item {
    display: flex; align-items: center; justify-content: space-between;
    padding: 0.95rem 1.3rem; border-radius: 14px;
    border: 1px solid rgba(212,168,83,0.07);
    background: rgba(212,168,83,0.02);
    transition: all 0.22s ease; cursor: default;
  }
  .nut-meal-item:hover {
    background: rgba(212,168,83,0.06);
    border-color: rgba(212,168,83,0.2);
    transform: translateX(4px);
  }
  .nut-meal-left { display: flex; align-items: center; gap: 1rem; }
  .nut-meal-num {
    font-family: 'Cinzel', serif; font-size: 0.85rem;
    color: rgba(212,168,83,0.18);
  }
  .nut-meal-name {
    font-size: 1.1rem; font-style: italic;
    color: rgba(229,217,190,0.7);
    transition: color 0.22s;
  }
  .nut-meal-item:hover .nut-meal-name { color: #e5d9be; }
  .nut-meal-dot {
    width: 5px; height: 5px; border-radius: 50%;
    background: rgba(212,168,83,0.15); flex-shrink: 0;
    transition: background 0.22s;
  }
  .nut-meal-item:hover .nut-meal-dot { background: #7dba8a; box-shadow: 0 0 6px rgba(125,186,138,0.5); }

  /* Right column */
  .nut-right { display: flex; flex-direction: column; gap: 1.2rem; }

  /* Climate cards */
  .nut-climate-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 0.9rem; }
  .nut-climate-card {
    background: linear-gradient(160deg, rgba(18,22,14,0.96), rgba(10,14,10,0.96));
    border: 1px solid rgba(212,168,83,0.1); border-radius: 20px;
    padding: 1.4rem 1rem;
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    text-align: center; gap: 0.5rem;
  }
  .nut-climate-icon { margin-bottom: 0.3rem; }
  .nut-climate-label {
    font-family: 'Cinzel', serif; font-size: 7.5px; letter-spacing: 0.38em;
    text-transform: uppercase; color: rgba(212,168,83,0.38);
  }
  .nut-climate-val {
    font-family: 'Cinzel', serif; font-size: 1.35rem; color: #e5d9be;
  }

  /* Amma card */
  .nut-amma-label {
    display: flex; align-items: center; gap: 0.55rem;
    font-family: 'Cinzel', serif; font-size: 8px; letter-spacing: 0.4em;
    text-transform: uppercase; color: rgba(212,168,83,0.45);
    margin-bottom: 1.2rem;
  }
  .nut-amma-btn {
    display: flex; align-items: center; justify-content: space-between;
    padding: 0.95rem 1.2rem; border-radius: 13px;
    border: 1px solid rgba(212,168,83,0.08);
    background: rgba(212,168,83,0.02);
    cursor: pointer; text-align: left; width: 100%; margin-bottom: 0.5rem;
    transition: all 0.22s ease; color: #e5d9be;
  }
  .nut-amma-btn:last-of-type { margin-bottom: 0; }
  .nut-amma-btn:hover {
    background: rgba(212,168,83,0.07);
    border-color: rgba(212,168,83,0.22);
    transform: translateX(4px);
  }
  .nut-amma-clip-label {
    font-family: 'Cinzel', serif; font-size: 7.5px; letter-spacing: 0.32em;
    text-transform: uppercase; color: rgba(212,168,83,0.35);
    margin-bottom: 0.25rem;
  }
  .nut-amma-clip-text {
    font-size: 1rem; font-style: italic; color: rgba(229,217,190,0.6);
    transition: color 0.22s;
  }
  .nut-amma-btn:hover .nut-amma-clip-text { color: #e5d9be; }
  .nut-play-icon { color: rgba(212,168,83,0.25); flex-shrink: 0; transition: all 0.22s; }
  .nut-amma-btn:hover .nut-play-icon { color: #d4a853; }

  /* AI card */
  .nut-ai-label {
    display: flex; align-items: center; gap: 0.55rem;
    font-family: 'Cinzel', serif; font-size: 8px; letter-spacing: 0.4em;
    text-transform: uppercase; color: rgba(212,168,83,0.45);
    margin-bottom: 1.2rem;
  }
  .nut-ai-row { display: flex; gap: 0.6rem; }
  .nut-ai-input {
    flex: 1; background: rgba(212,168,83,0.04);
    border: 1px solid rgba(212,168,83,0.12); border-radius: 13px;
    padding: 0.9rem 1.2rem; color: #e5d9be;
    font-family: 'Cormorant Garamond', serif; font-size: 1rem; font-style: italic;
    outline: none; transition: all 0.2s; letter-spacing: 0.03em;
  }
  .nut-ai-input::placeholder { color: rgba(229,217,190,0.2); }
  .nut-ai-input:focus {
    border-color: rgba(212,168,83,0.35);
    background: rgba(212,168,83,0.07);
    box-shadow: 0 0 0 3px rgba(212,168,83,0.05);
  }
  .nut-ai-btn {
    padding: 0.9rem 1rem; border-radius: 13px;
    border: 1px solid rgba(212,168,83,0.18);
    background: rgba(212,168,83,0.06); color: #d4a853;
    cursor: pointer; transition: all 0.22s; flex-shrink: 0;
  }
  .nut-ai-btn:hover {
    background: rgba(212,168,83,0.12);
    border-color: rgba(212,168,83,0.35);
  }

  /* Leaf bg deco */
  .nut-leaf-deco {
    position: absolute; right: -40px; bottom: -40px;
    color: rgba(212,168,83,0.03); transform: rotate(45deg);
    pointer-events: none;
  }
`;

const Nutrition = ({ userProfile }) => {
  const navigate = useNavigate();
  const { dominant } = userProfile;
  const [customText, setCustomText] = useState('');
  const [weather, setWeather]       = useState(null);
  const [city, setCity]             = useState('Detecting...');
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(async (pos) => {
      const { latitude, longitude } = pos.coords;
      try {
        const wRes  = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weathercode,relative_humidity_2m,windspeed_10m&timezone=auto`);
        const wData = await wRes.json();
        const gRes  = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`);
        const gData = await gRes.json();
        setCity(gData.address?.city || gData.address?.town || 'Your Location');
        setWeather({
          temp:     Math.round(wData.current.temperature_2m),
          humidity: wData.current.relative_humidity_2m,
          wind:     wData.current.windspeed_10m,
          code:     wData.current.weathercode,
        });
      } catch (e) { console.error('Weather error', e); }
    });
    const timer = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const getDynamicMeals = () => {
    const hour  = currentTime.getHours();
    const isHot = (weather?.temp || 25) > 28;
    let timeOfDay = 'Morning';
    if (hour >= 11 && hour < 17) timeOfDay = 'Afternoon';
    if (hour >= 17 || hour < 5)  timeOfDay = 'Evening';

    const database = {
      Vata: {
        Morning:   ['Warm Oats with Ghee','Stewed Cinnamon Apples','Almond Milk','Soaked Raisins','Masala Chai'],
        Afternoon: isHot ? ['Coconut Rice','Avocado Salad','Moong Dal','Sweet Potato','Mango Juice']
                         : ['Root Veggie Soup','Quinoa Pilaf','Baked Squash','Hot Lentils','Ginger Tea'],
        Evening:   ['Steamed Carrots','Mung Bean Khichdi','Warm Sesame Milk','Pumpkin Mash','Cumin Water'],
      },
      Pitta: {
        Morning:   ['Sweet Rice Pudding','Fresh Pears','Coconut Water','Mild Granola','Cardamom Milk'],
        Afternoon: isHot ? ['Cucumber Raita','Watermelon Salad','Mint Infused Rice','Cold Tofu Scramble','Aloe Juice']
                         : ['Zucchini Noodles','Basmati Pilaf','Sweet Cabbage','Steamed Asparagus','Fennel Tea'],
        Evening:   ['Split Pea Soup','Saffron Rice','Cucumber Salad','Boiled Potatoes','Ghee Toast'],
      },
      Kapha: {
        Morning:   ['Hot Spiced Rye','Buckwheat Pancakes','Black Coffee','Dry Figs','Honey Water'],
        Afternoon: isHot ? ['Spicy Chickpea Salad','Grilled Sprouts','Barley Soup','Bitter Greens','Buttermilk']
                         : ['Roasted Corn','Millet Upma','Steamed Broccoli','Spiced Beans','Tulsi Tea'],
        Evening:   ['Clear Veggie Broth','Baked Chickpeas','Raw Honey','Light Quinoa','Hot Ginger Water'],
      },
    };

    const hour2 = currentTime.getHours();
    let tod = 'Morning';
    if (hour2 >= 11 && hour2 < 17) tod = 'Afternoon';
    if (hour2 >= 17 || hour2 < 5)  tod = 'Evening';
    return database[dominant][tod];
  };

  const getMealLabel = () => {
    const h = currentTime.getHours();
    if (h < 11) return 'Breakfast';
    if (h < 17) return 'Lunch';
    return 'Dinner';
  };

  const playAmma = (file) => { new Audio(`/audio/${file}.mp3`).play(); };
  const speakAI  = (text) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices();
    u.voice = voices.find(v => v.name.includes('Google') && v.name.includes('Female')) || voices[0];
    window.speechSynthesis.speak(u);
  };

  const ammaClips = [
    { text: 'ಹೇ, ಬಿಸಿ ನೀರು ಕುಡಿಯಿರಿ',                    file: 'water',  label: 'Hydration'    },
    { text: 'ಜಂಕ್ ಫುಡ್ ತಿನ್ನೋಡನ್ನು ತಪ್ಪಿಸು',              file: 'junk',   label: 'Health Alert' },
    { text: 'ನಿನ್ನ ದೇಹವು ತಾಜಾ ತಾರಕರಿಗಳನು ಇಷ್ಟ ಪಡುತದೆ',   file: 'veggies',label: 'Nutrition'     },
  ];

  return (
    <div className="nut-root">
      <style>{css}</style>

      {/* Header */}
      <header className="nut-header">
        <button className="nut-back" onClick={() => navigate('/dashboard')}>
          <ArrowLeft size={14} /> Back to Sanctuary
        </button>
        <div className="nut-env-tag">
          <CloudSun size={15} style={{ color: '#d4a853' }} />
          <div>
            <span className="nut-env-label">Live Environment</span>
            <span className="nut-env-val">{city} · {weather?.temp ?? '--'}°C</span>
          </div>
        </div>
      </header>

      <main className="nut-main">

        {/* ── LEFT: Meal Hub ── */}
        <div className="nut-card" style={{ animationDelay: '0s' }}>
          <Leaf size={260} className="nut-leaf-deco" />

          <div className="nut-hub-top">
            <div>
              <div className="nut-hub-title">Diet Hub</div>
              <div className="nut-hub-sub">
                Synchronized with {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
            <div className="nut-hub-icon">
              <Utensils size={22} />
            </div>
          </div>

          <div className="nut-sep" />

          <div className="nut-meal-heading">
            Optimal <span>{getMealLabel()}</span> for <span>{dominant}</span> Nature
          </div>

          <div className="nut-meal-list">
            {getDynamicMeals().map((m, i) => (
              <div key={i} className="nut-meal-item">
                <div className="nut-meal-left">
                  <span className="nut-meal-num">0{i + 1}</span>
                  <span className="nut-meal-name">{m}</span>
                </div>
                <span className="nut-meal-dot" />
              </div>
            ))}
          </div>
        </div>

        {/* ── RIGHT column ── */}
        <div className="nut-right">

          {/* Climate */}
          <div className="nut-climate-grid">
            <div className="nut-climate-card">
              <Droplets size={20} className="nut-climate-icon" style={{ color: '#7dba8a' }} />
              <span className="nut-climate-label">Humidity</span>
              <span className="nut-climate-val">{weather?.humidity ?? '--'}%</span>
            </div>
            <div className="nut-climate-card">
              <Wind size={20} className="nut-climate-icon" style={{ color: 'rgba(212,168,83,0.7)' }} />
              <span className="nut-climate-label">Wind Speed</span>
              <span className="nut-climate-val">{weather?.wind ?? '--'} <span style={{ fontSize: '0.7rem', opacity: 0.5 }}>km/h</span></span>
            </div>
          </div>

          {/* Amma's Reminders */}
          <div className="nut-card">
            <div className="nut-amma-label">
              <MessageSquareHeart size={14} style={{ color: '#d4a853' }} />
              Amma's Reminders
            </div>
            {ammaClips.map((clip, i) => (
              <button key={i} className="nut-amma-btn" onClick={() => playAmma(clip.file)}>
                <div>
                  <div className="nut-amma-clip-label">{clip.label}</div>
                  <div className="nut-amma-clip-text">{clip.text}</div>
                </div>
                <Play size={13} className="nut-play-icon" fill="currentColor" />
              </button>
            ))}
          </div>

          {/* AI Assistant */}
          <div className="nut-card">
            <div className="nut-ai-label">
              <Mic size={14} style={{ color: '#d4a853' }} />
              Assistant AI
            </div>
            <div className="nut-ai-row">
              <input
                type="text"
                className="nut-ai-input"
                placeholder="Ask your body a question..."
                value={customText}
                onChange={e => setCustomText(e.target.value)}
              />
              <button className="nut-ai-btn" onClick={() => speakAI(customText)}>
                <Volume2 size={18} />
              </button>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

export default Nutrition;