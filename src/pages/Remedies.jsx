import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft, Brain, Thermometer, Wind,
  RefreshCw, BatteryLow, Moon,
  Utensils, PersonStanding, Activity
} from 'lucide-react';
import { symptomsData } from '../data/remedies';
import UserHeader from '../components/UserHeader';


const iconMap = {
  "Headache":             Brain,
  "Fever / Body Heat":    Thermometer,
  "Digestive Distress":   RefreshCw,
  "Cold / Cough":         Wind,
  "Stomach Issues":       Utensils,
  "Low Energy / Fatigue": BatteryLow,
  "Sleep Issues":         Moon,
  "Body Pain":            PersonStanding,
};

const MandalaIcon = ({ size = 44, color = '#d4a853' }) => (
  <svg width={size} height={size} viewBox="0 0 60 60"
    style={{ animation: 'remSpin 25s linear infinite', display: 'block', flexShrink: 0 }}>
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

  @keyframes remSpin    { to { transform: rotate(360deg); } }
  @keyframes remGlow    { 0%,100%{box-shadow:0 0 60px rgba(212,168,83,0.05),0 40px 80px rgba(0,0,0,0.6)} 50%{box-shadow:0 0 90px rgba(212,168,83,0.1),0 40px 80px rgba(0,0,0,0.6)} }
  @keyframes remFadeIn  { from{opacity:0;transform:translateY(14px)} to{opacity:1;transform:translateY(0)} }
  @keyframes remSlideIn { from{opacity:0;transform:translateX(20px)} to{opacity:1;transform:translateX(0)} }

  .rem-root {
    font-family: 'Cormorant Garamond', Georgia, serif;
    min-height: 100vh;
    background: radial-gradient(ellipse at 30% 20%, #0f1a10 0%, #080b08 40%, #06090a 100%);
    color: #e5d9be;
    padding: 2.5rem 1.8rem;
    overflow: hidden;
  }
  .rem-root *, .rem-root *::before, .rem-root *::after { box-sizing: border-box; margin: 0; padding: 0; }

  /* Header */
  .rem-header {
    display: flex; justify-content: space-between; align-items: center;
    max-width: 960px; margin: 0 auto 3rem;
  }
  .rem-back {
    display: inline-flex; align-items: center; gap: 0.5rem;
    font-family: 'Cinzel', serif; font-size: 9px; letter-spacing: 0.42em;
    text-transform: uppercase; color: rgba(212,168,83,0.4);
    background: none; border: none; cursor: pointer; transition: color 0.2s;
  }
  .rem-back:hover { color: rgba(212,168,83,0.85); }

  .rem-engine-tag {
    display: flex; align-items: center; gap: 0.55rem;
    font-family: 'Cinzel', serif; font-size: 8.5px; letter-spacing: 0.38em;
    text-transform: uppercase; color: rgba(212,168,83,0.45);
    padding: 0.5rem 1.1rem;
    border: 1px solid rgba(212,168,83,0.13);
    border-radius: 99px;
    background: rgba(212,168,83,0.03);
  }
  .rem-engine-dot { width: 5px; height: 5px; border-radius: 50%; background: rgba(212,168,83,0.4); }

  .rem-wrap { max-width: 960px; margin: 0 auto; }

  /* Section heading */
  .rem-section-title {
    text-align: center; margin-bottom: 3rem;
    animation: remFadeIn 0.6s ease forwards;
  }
  .rem-section-title h2 {
    font-family: 'Cinzel', serif; font-size: 2.4rem; font-weight: 400;
    color: #e5d9be; letter-spacing: 0.06em; margin-bottom: 0.6rem;
  }
  .rem-section-title p {
    font-style: italic; font-size: 0.9rem; color: rgba(212,168,83,0.4);
    letter-spacing: 0.18em;
  }

  .rem-sep {
    width: 80px; height: 1px; margin: 0.9rem auto;
    background: linear-gradient(to right, transparent, rgba(212,168,83,0.3), transparent);
  }

  /* Category grid */
  .rem-grid {
    display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 0.85rem;
    animation: remFadeIn 0.6s ease forwards;
  }

  .rem-cat-btn {
    display: flex; align-items: center; gap: 1.2rem;
    padding: 1.4rem 1.6rem; border-radius: 18px;
    border: 1px solid rgba(212,168,83,0.09);
    background: rgba(212,168,83,0.02);
    cursor: pointer; text-align: left;
    transition: all 0.25s ease; width: 100%;
    color: #e5d9be;
  }
  .rem-cat-btn:hover {
    background: rgba(212,168,83,0.07);
    border-color: rgba(212,168,83,0.25);
    transform: translateY(-2px);
    box-shadow: 0 8px 32px rgba(0,0,0,0.4);
  }
  .rem-cat-icon {
    padding: 0.85rem; border-radius: 12px;
    border: 1px solid rgba(212,168,83,0.1);
    background: rgba(212,168,83,0.04);
    color: rgba(212,168,83,0.6);
    transition: all 0.25s ease; flex-shrink: 0;
  }
  .rem-cat-btn:hover .rem-cat-icon {
    color: #d4a853; border-color: rgba(212,168,83,0.3);
    background: rgba(212,168,83,0.09);
  }
  .rem-cat-name {
    font-size: 1.1rem; color: rgba(229,217,190,0.8); margin-bottom: 0.2rem;
  }
  .rem-cat-arrow {
    font-family: 'Cinzel', serif; font-size: 8px; letter-spacing: 0.3em;
    color: rgba(212,168,83,0.3); text-transform: uppercase;
    transition: color 0.25s;
  }
  .rem-cat-btn:hover .rem-cat-arrow { color: rgba(212,168,83,0.7); }

  /* Subtype list */
  .rem-subtype-wrap {
    max-width: 680px; margin: 0 auto;
    animation: remSlideIn 0.5s ease forwards;
  }
  .rem-subtype-item {
    display: flex; justify-content: space-between; align-items: center;
    padding: 1.3rem 1.6rem; border-radius: 16px;
    border: 1px solid rgba(212,168,83,0.09);
    background: rgba(212,168,83,0.02);
    cursor: pointer; text-align: left; width: 100%; margin-bottom: 0.6rem;
    transition: all 0.22s ease; color: #e5d9be;
  }
  .rem-subtype-item:hover {
    background: rgba(212,168,83,0.07);
    border-color: rgba(212,168,83,0.25);
    transform: translateX(5px);
  }
  .rem-subtype-name {
    font-family: 'Cinzel', serif; font-size: 1rem; letter-spacing: 0.06em;
    color: #d4a853; margin-bottom: 0.35rem;
  }
  .rem-subtype-desc {
    font-size: 0.92rem; font-style: italic;
    color: rgba(229,217,190,0.35); line-height: 1.55;
  }
  .rem-subtype-check { color: rgba(212,168,83,0.3); transition: color 0.22s; flex-shrink: 0; }
  .rem-subtype-item:hover .rem-subtype-check { color: #d4a853; }

  .rem-ghost-btn {
    width: 100%; text-align: center; margin-top: 2rem;
    background: none; border: none; cursor: pointer;
    font-family: 'Cinzel', serif; font-size: 8.5px; letter-spacing: 0.38em;
    text-transform: uppercase; color: rgba(212,168,83,0.3);
    transition: color 0.2s;
  }
  .rem-ghost-btn:hover { color: rgba(212,168,83,0.75); }

  /* Result view */
  .rem-result-wrap {
    max-width: 920px; margin: 0 auto;
    animation: remFadeIn 0.6s ease forwards;
  }
  .rem-result-header { text-align: center; margin-bottom: 3rem; }
  .rem-result-tag {
    font-family: 'Cinzel', serif; font-size: 8px; letter-spacing: 0.48em;
    text-transform: uppercase; color: rgba(212,168,83,0.5);
    display: block; margin-bottom: 0.8rem;
  }
  .rem-result-title {
    font-family: 'Cinzel', serif; font-size: 2.6rem; font-weight: 400;
    color: #e5d9be; letter-spacing: 0.1em;
  }

  .rem-result-grid {
    display: grid; grid-template-columns: 1fr;
    gap: 1.4rem;
  }
  @media (min-width: 700px) {
    .rem-result-grid { grid-template-columns: 3fr 2fr; }
  }

  /* Remedies card */
  .rem-protocol-card {
    background: linear-gradient(160deg, rgba(18,22,14,0.96), rgba(10,14,10,0.96));
    border: 1px solid rgba(212,168,83,0.13); border-radius: 22px;
    padding: 2rem 2.2rem;
    animation: remGlow 5s ease-in-out infinite;
  }
  .rem-protocol-label {
    font-family: 'Cinzel', serif; font-size: 8px; letter-spacing: 0.42em;
    text-transform: uppercase; color: rgba(212,168,83,0.45);
    display: flex; align-items: center; gap: 0.5rem;
    margin-bottom: 2rem;
  }
  .rem-remedy-item { display: flex; gap: 1.2rem; margin-bottom: 2rem; }
  .rem-remedy-item:last-child { margin-bottom: 0; }
  .rem-remedy-num {
    font-family: 'Cinzel', serif; font-size: 1.3rem;
    color: rgba(212,168,83,0.18); flex-shrink: 0;
    transition: color 0.25s;
  }
  .rem-remedy-item:hover .rem-remedy-num { color: #d4a853; }
  .rem-remedy-heading {
    font-family: 'Cinzel', serif; font-size: 8.5px; letter-spacing: 0.32em;
    text-transform: uppercase; color: #d4a853;
    padding: 0.3rem 0.75rem; border-radius: 6px;
    border-left: 2px solid rgba(212,168,83,0.5);
    background: rgba(212,168,83,0.06);
    display: inline-block; margin-bottom: 0.5rem;
  }
  .rem-remedy-desc {
    font-size: 0.97rem; font-style: italic;
    color: rgba(229,217,190,0.5); line-height: 1.68;
  }
  .rem-remedy-item:hover .rem-remedy-desc { color: rgba(229,217,190,0.8); }

  /* Yoga sidebar */
  .rem-yoga-card {
    background: linear-gradient(160deg, rgba(18,22,14,0.96), rgba(10,14,10,0.96));
    border: 1px solid rgba(212,168,83,0.13); border-radius: 22px;
    padding: 1.8rem; overflow: hidden; position: relative;
    animation: remGlow 5s ease-in-out infinite;
  }
  .rem-yoga-label {
    font-family: 'Cinzel', serif; font-size: 8px; letter-spacing: 0.42em;
    text-transform: uppercase; color: rgba(212,168,83,0.45);
    margin-bottom: 0.7rem; display: block;
  }
  .rem-yoga-name {
    font-family: 'Cinzel', serif; font-size: 1.1rem; letter-spacing: 0.1em;
    color: #e5d9be; margin-bottom: 1.2rem;
  }
  .rem-yoga-img {
    width: 100%; height: 160px; object-fit: cover;
    border-radius: 14px; border: 1px solid rgba(212,168,83,0.1);
    display: block; transition: transform 0.6s ease;
  }
  .rem-yoga-card:hover .rem-yoga-img { transform: scale(1.04); }
  .rem-yoga-bg-icon {
    position: absolute; right: -16px; top: -16px;
    color: rgba(212,168,83,0.04); transform: rotate(12deg);
  }

  /* CTA */
  .rem-cta {
    width: 100%; border: none; border-radius: 50px; padding: 1.05rem;
    background: linear-gradient(135deg, #8a6520 0%, #d4a853 45%, #b8860b 100%);
    color: #0d1008; font-family: 'Cinzel', serif; font-size: 9px;
    letter-spacing: 0.38em; text-transform: uppercase; cursor: pointer;
    transition: all 0.25s ease; margin-top: 1.2rem; font-weight: 600;
    box-shadow: 0 4px 24px rgba(212,168,83,0.25), 0 1px 0 rgba(255,240,180,0.3) inset;
  }
  .rem-cta:hover { transform: translateY(-2px); box-shadow: 0 8px 32px rgba(212,168,83,0.4); filter: brightness(1.08); }
`;

const Remedies = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState(null);
  const [selectedSubType, setSelectedSubType] = useState(null);

  return (
    <div className="rem-root">
      <style>{css}</style>

      {/* Header */}
      <header className="rem-header">
        <UserHeader backTo="/dashboard" backLabel="Back to Sanctuary" />
        <div className="rem-engine-tag">
          <span className="rem-engine-dot" />
          Prakruthi Engine
          <span className="rem-engine-dot" />
        </div>
      </header>

      <div className="rem-wrap">

        {/* STEP 0 — Category Grid */}
        {step === 0 && (
          <>
            <div className="rem-section-title">
              <h2>Nature's Wisdom</h2>
              <div className="rem-sep" />
              <p>Select the area of discomfort to begin</p>
            </div>
            <div className="rem-grid">
              {Object.keys(symptomsData).map((s) => {
                const Icon = iconMap[s];
                return (
                  <button key={s} className="rem-cat-btn"
                    onClick={() => { setSelected(s); setStep(0.5); }}>
                    <div className="rem-cat-icon">
                      {Icon && <Icon size={26} strokeWidth={1.2} />}
                    </div>
                    <div>
                      <div className="rem-cat-name">{s}</div>
                      <div className="rem-cat-arrow">Explore →</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </>
        )}

        {/* STEP 0.5 — Sub-types */}
        {step === 0.5 && selected && (
          <div className="rem-subtype-wrap">
            <div className="rem-section-title">
              <p style={{ marginBottom: '0.4rem' }}>{selected}</p>
              <h2>Refine your symptoms</h2>
              <div className="rem-sep" />
            </div>
            {Object.keys(symptomsData[selected].subTypes).map((type) => (
              <button key={type} className="rem-subtype-item"
                onClick={() => { setSelectedSubType(type); setStep(1); }}>
                <div>
                  <div className="rem-subtype-name">{type}</div>
                  <div className="rem-subtype-desc">
                    {symptomsData[selected].subTypes[type].desc}
                  </div>
                </div>
                <ArrowLeft size={18} className="rem-subtype-check"
                  style={{ transform: 'rotate(180deg)' }} />
              </button>
            ))}
            <button className="rem-ghost-btn" onClick={() => setStep(0)}>
              ← Return
            </button>
          </div>
        )}

        {/* STEP 1 — Result */}
        {step === 1 && selected && selectedSubType && (
          <div className="rem-result-wrap">
            <div className="rem-result-header">
              <span className="rem-result-tag">Recommended Healing</span>
              <div className="rem-result-title">{selectedSubType}</div>
              <div className="rem-sep" style={{ marginTop: '1rem' }} />
            </div>

            <div className="rem-result-grid">

              {/* Remedies */}
              <div className="rem-protocol-card">
                <div className="rem-protocol-label">
                  <Utensils size={13} />
                  Ayurvedic Protocol
                </div>
                {symptomsData[selected].subTypes[selectedSubType].remedies.map((r, i) => {
                  const heading = r.match(/\*\*(.*?)\*\*/)?.[1];
                  const description = r.replace(/\*\*(.*?)\*\*/, '').replace(/^:\s*/, '');
                  return (
                    <div key={i} className="rem-remedy-item">
                      <span className="rem-remedy-num">0{i + 1}</span>
                      <div>
                        {heading && <div className="rem-remedy-heading">{heading}</div>}
                        <p className="rem-remedy-desc">{description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Yoga sidebar */}
              <div>
                <div className="rem-yoga-card">
                  <Activity size={110} className="rem-yoga-bg-icon" />
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                    <MandalaIcon size={36} color="#d4a853" />
                    <div>
                      <span className="rem-yoga-label">Yoga Therapy</span>
                      <div className="rem-yoga-name">
                        {symptomsData[selected].subTypes[selectedSubType].yoga.name}
                      </div>
                    </div>
                  </div>
                  <img
                    src={symptomsData[selected].subTypes[selectedSubType].yoga.image}
                    alt={symptomsData[selected].subTypes[selectedSubType].yoga.name}
                    className="rem-yoga-img"
                  />
                </div>

                <button className="rem-cta"
                  onClick={() => { setStep(0); setSelectedSubType(null); }}>
                  New Consultation
                </button>

                <button className="rem-ghost-btn" onClick={() => setStep(0.5)}>
                  ← Refine Symptoms
                </button>
              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default Remedies;