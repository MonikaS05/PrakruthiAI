import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Play, ArrowLeft } from 'lucide-react';
import UserHeader from '../components/UserHeader';

const yogaData = {
  Vata: [
    { id: 1, title: "Nadi Shodhana", video: "https://www.youtube.com/embed/Biry04x7rFM", focus: "Breathing" },
    { id: 2, title: "Balasana", video: "https://www.youtube.com/embed/kH12QrSGedM", focus: "Child's Pose" },
    { id: 3, title: "Forward Bending", video: "https://www.youtube.com/embed/2S_qIQEmmjQ", focus: "Stretch" },
    { id: 4, title: "Legs Up Wall", video: "https://www.youtube.com/embed/RWVmztMYL9I", focus: "Relaxation" },
    { id: 5, title: "Gentle Yoga Flow", video: "https://www.youtube.com/embed/oPIn3_SdbkE", focus: "Vata Flow" }
  ],
  Pitta: [
    { id: 1, title: "Sheetali Pranayama", video: "https://www.youtube.com/embed/8h8jmZQwLrU", focus: "Cooling Breath" },
    { id: 2, title: "Seated Forward Bend", video: "https://www.youtube.com/embed/XV0MtgxpXoc", focus: "Cooling" },
    { id: 3, title: "Bhujangasana", video: "https://www.youtube.com/embed/QAX6Sx5zGz8", focus: "Cobra Pose" },
    { id: 4, title: "Boat Pose", video: "https://www.youtube.com/embed/AV7VHk5qlHg", focus: "Core" },
    { id: 5, title: "Slow Yoga Flow", video: "https://www.youtube.com/embed/dccFTemWo0M", focus: "Pitta Flow" }
  ],
  Kapha: [
    { id: 1, title: "Sun Salutation", video: "https://www.youtube.com/embed/YAq_oCjnkWY", focus: "Energizing" },
    { id: 2, title: "Virabhadrasana", video: "https://www.youtube.com/embed/fiOXtyjQzY8", focus: "Warrior Pose" },
    { id: 3, title: "Camel Pose", video: "https://www.youtube.com/embed/dhGeqzMzyhY", focus: "Opening" },
    { id: 4, title: "Vinyasa Flow", video: "https://www.youtube.com/embed/i6zeyTcBMrs", focus: "Movement" },
    { id: 5, title: "Bridge Pose", video: "https://www.youtube.com/embed/iyICFOpj9LY", focus: "Stimulating" }
  ]
};

const MandalaIcon = ({ size = 44, color = '#d4a853' }) => (
  <svg width={size} height={size} viewBox="0 0 60 60"
    style={{ animation: 'ysSpin 25s linear infinite', display: 'block' }}>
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
  @keyframes ysSpin { to { transform: rotate(360deg); } }
  @keyframes ysGlow {
    0%,100% { box-shadow: 0 0 60px rgba(212,168,83,0.05), 0 40px 80px rgba(0,0,0,0.6); }
    50%      { box-shadow: 0 0 90px rgba(212,168,83,0.09), 0 40px 80px rgba(0,0,0,0.6); }
  }

  .ys-root {
    font-family: 'Cormorant Garamond', Georgia, serif;
    min-height: 100vh;
    background: radial-gradient(ellipse at 30% 20%, #0f1a10 0%, #080b08 40%, #06090a 100%);
    color: #e5d9be;
    padding: 2.5rem 1.8rem;
  }
  .ys-root *, .ys-root *::before, .ys-root *::after { box-sizing: border-box; margin: 0; padding: 0; }

  .ys-back {
    display: inline-flex; align-items: center; gap: 0.5rem;
    font-family: 'Cinzel', serif; font-size: 9px; letter-spacing: 0.42em;
    text-transform: uppercase; color: rgba(212,168,83,0.4);
    background: none; border: none; cursor: pointer;
    margin-bottom: 2.2rem; transition: color 0.2s;
  }
  .ys-back:hover { color: rgba(212,168,83,0.8); }

  .ys-dosha-tag {
    display: flex; align-items: center; gap: 0.55rem;
    font-family: 'Cinzel', serif; font-size: 8.5px; letter-spacing: 0.44em;
    text-transform: uppercase; color: rgba(212,168,83,0.45);
    font-style: italic; margin-bottom: 2rem;
  }
  .ys-dot { width: 5px; height: 5px; border-radius: 50%; background: rgba(212,168,83,0.35); }

  .ys-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 2rem;
    max-width: 1000px;
    margin: 0 auto;
  }
  @media (min-width: 900px) {
    .ys-grid { grid-template-columns: 2fr 1fr; }
  }

  /* Video */
  .ys-video-wrap {
    aspect-ratio: 16/9; width: 100%;
    border-radius: 22px; overflow: hidden;
    border: 1px solid rgba(212,168,83,0.14);
    background: #000;
    box-shadow: 0 8px 48px rgba(0,0,0,0.65);
  }
  .ys-video-wrap iframe { width: 100%; height: 100%; border: none; display: block; }

  /* Asana info card */
  .ys-info-card {
    margin-top: 1.2rem;
    background: linear-gradient(160deg, rgba(18,22,14,0.96), rgba(10,14,10,0.96));
    border: 1px solid rgba(212,168,83,0.13);
    border-radius: 22px;
    padding: 1.6rem 1.8rem;
    display: flex; align-items: center; gap: 1.4rem;
    animation: ysGlow 5s ease-in-out infinite;
  }
  .ys-info-name {
    font-family: 'Cinzel', serif; font-size: 1.4rem; letter-spacing: 0.18em;
    text-transform: uppercase; color: #d4a853; margin-bottom: 0.25rem;
  }
  .ys-info-focus {
    font-style: italic; font-size: 1rem; color: rgba(229,217,190,0.38);
  }

  .ys-sep {
    width: 100%; height: 1px;
    background: linear-gradient(to right, transparent, rgba(212,168,83,0.18), transparent);
    margin: 0.8rem 0;
  }

  /* Sidebar */
  .ys-sidebar-label {
    font-family: 'Cinzel', serif; font-size: 8.5px; letter-spacing: 0.42em;
    text-transform: uppercase; color: rgba(212,168,83,0.45);
    font-style: italic; margin-bottom: 1.1rem; display: block;
  }
  .ys-list { display: flex; flex-direction: column; gap: 0.55rem; }

  .ys-item {
    display: flex; align-items: center; gap: 1rem;
    padding: 0.95rem 1.2rem; border-radius: 14px;
    border: 1px solid rgba(212,168,83,0.08);
    background: rgba(212,168,83,0.02);
    cursor: pointer; text-align: left; width: 100%;
    transition: all 0.22s ease;
  }
  .ys-item:hover {
    background: rgba(212,168,83,0.07);
    border-color: rgba(212,168,83,0.22);
    transform: translateX(4px);
  }
  .ys-item.active {
    background: rgba(212,168,83,0.09);
    border-color: rgba(212,168,83,0.32);
  }
  .ys-item-num {
    font-family: 'Cinzel', serif; font-size: 1.05rem;
    color: rgba(212,168,83,0.2); flex-shrink: 0; transition: color 0.22s;
  }
  .ys-item.active .ys-item-num { color: #d4a853; }

  .ys-item-title {
    font-size: 1.05rem; color: rgba(229,217,190,0.45);
    flex: 1; transition: color 0.22s;
  }
  .ys-item.active .ys-item-title { color: #e5d9be; }

  .ys-play { color: #d4a853; opacity: 0; transition: opacity 0.22s; flex-shrink: 0; }
  .ys-item.active .ys-play { opacity: 1; }
`;

const YogaStudio = ({ userProfile }) => {
  const navigate = useNavigate();
  const userDosha = userProfile?.dominant || 'Vata';
  const playlist = yogaData[userDosha];
  const [activeIndex, setActiveIndex] = useState(0);
  const current = playlist[activeIndex];

  return (
    <div className="ys-root">
      <style>{css}</style>

      <UserHeader backTo="/dashboard" backLabel="Back to Sanctuary" />

      <div className="ys-dosha-tag">
        <span className="ys-dot" />
        {userDosha} Yoga Sequence
        <span className="ys-dot" />
      </div>

      <div className="ys-grid">

        {/* Left — Video + Info */}
        <div>
          <div className="ys-video-wrap">
            <iframe
              key={current.video}
              src={current.video}
              title={current.title}
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
            />
          </div>

          <div className="ys-info-card">
            <MandalaIcon size={46} color="#d4a853" />
            <div>
              <div className="ys-info-name">{current.title}</div>
              <div className="ys-sep" />
              <div className="ys-info-focus">Focus — {current.focus}</div>
            </div>
          </div>
        </div>

        {/* Right — Playlist */}
        <div>
          <span className="ys-sidebar-label">{userDosha} Asana Sequence</span>
          <div className="ys-list">
            {playlist.map((asana, i) => (
              <button
                key={asana.id}
                className={`ys-item${activeIndex === i ? ' active' : ''}`}
                onClick={() => setActiveIndex(i)}
              >
                <span className="ys-item-num">0{i + 1}</span>
                <span className="ys-item-title">{asana.title}</span>
                <Play size={13} className="ys-play" fill="currentColor" />
              </button>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default YogaStudio;