import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, LogOut } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

const MandalaIcon = ({ size = 28, color = '#d4a853' }) => (
  <svg width={size} height={size} viewBox="0 0 60 60"
    style={{ animation: 'uhSpin 25s linear infinite', display: 'block', flexShrink: 0 }}>
    <style>{`@keyframes uhSpin { to { transform: rotate(360deg); } }`}</style>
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

  .uh-header {
    display: flex; justify-content: space-between; align-items: center;
    max-width: 1100px; margin: 0 auto 2.5rem;
    padding-bottom: 1.6rem;
    border-bottom: 1px solid rgba(212,168,83,0.08);
  }

  .uh-back {
    display: inline-flex; align-items: center; gap: 0.5rem;
    font-family: 'Cinzel', serif; font-size: 9px; letter-spacing: 0.42em;
    text-transform: uppercase; color: rgba(212,168,83,0.4);
    background: none; border: none; cursor: pointer; transition: color 0.2s;
  }
  .uh-back:hover { color: rgba(212,168,83,0.85); }

  .uh-right { display: flex; align-items: center; gap: 1rem; }

  .uh-user-pill {
    display: flex; align-items: center; gap: 0.75rem;
    padding: 0.5rem 1.1rem 0.5rem 0.5rem;
    border: 1px solid rgba(212,168,83,0.13);
    border-radius: 99px; background: rgba(212,168,83,0.03);
  }
  .uh-avatar {
    width: 30px; height: 30px; border-radius: 50%;
    border: 1px solid rgba(212,168,83,0.25);
    background: rgba(212,168,83,0.08);
    display: flex; align-items: center; justify-content: center;
    font-family: 'Cinzel', serif; font-size: 11px; color: #d4a853;
    flex-shrink: 0;
  }
  .uh-user-info { display: flex; flex-direction: column; }
  .uh-greeting {
    font-family: 'Cinzel', serif; font-size: 7px; letter-spacing: 0.35em;
    text-transform: uppercase; color: rgba(212,168,83,0.35);
  }
  .uh-name {
    font-family: 'Cormorant Garamond', serif; font-size: 0.95rem;
    color: rgba(229,217,190,0.75); font-style: italic;
  }

  .uh-logout {
    display: inline-flex; align-items: center; gap: 0.4rem;
    font-family: 'Cinzel', serif; font-size: 8px; letter-spacing: 0.32em;
    text-transform: uppercase; color: rgba(212,168,83,0.3);
    background: rgba(212,168,83,0.03); border: 1px solid rgba(212,168,83,0.1);
    border-radius: 99px; padding: 0.5rem 1rem; cursor: pointer;
    transition: all 0.22s ease;
  }
  .uh-logout:hover {
    color: rgba(200,80,80,0.8);
    border-color: rgba(200,80,80,0.25);
    background: rgba(200,80,80,0.05);
  }
`;

const UserHeader = ({ backTo = '/dashboard', backLabel = 'Back to Sanctuary', showBack = true }) => {
  const navigate  = useNavigate();
  const { user, logout } = useAuth();

  const initials = user?.name
    ? user.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()
    : 'P';

  return (
    <>
      <style>{css}</style>
      <header className="uh-header">

        {/* Left — back button */}
        {showBack ? (
          <button className="uh-back" onClick={() => navigate(backTo)}>
            <ArrowLeft size={14} />
            {backLabel}
          </button>
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <MandalaIcon size={30} color="#d4a853" />
            <span style={{
              fontFamily: "'Cinzel', serif", fontSize: '11px',
              letterSpacing: '0.35em', textTransform: 'uppercase',
              color: 'rgba(229,217,190,0.6)'
            }}>
              Prakriti AI
            </span>
          </div>
        )}

        {/* Right — user pill + logout */}
        <div className="uh-right">
          <div className="uh-user-pill">
            <div className="uh-avatar">{initials}</div>
            <div className="uh-user-info">
              <span className="uh-greeting">Namaste</span>
              <span className="uh-name">{user?.name || 'Seeker'}</span>
            </div>
          </div>
          <button className="uh-logout" onClick={logout}>
            <LogOut size={11} />
            Leave
          </button>
        </div>

      </header>
    </>
  );
};

export default UserHeader;