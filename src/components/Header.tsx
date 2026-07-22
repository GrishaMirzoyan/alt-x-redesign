import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface HeaderProps {
  onLaunchWorkstation?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onLaunchWorkstation }) => {
  return (
    <header style={{
      position: 'sticky',
      top: 0,
      zIndex: 50,
      background: 'rgba(255, 255, 255, 0.85)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid var(--border-light)',
      height: '60px',
      display: 'flex',
      alignItems: 'center',
    }}>
      <div className="container" style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%'
      }}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <a href="#" style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '18px',
            fontWeight: 800,
            letterSpacing: '0.05em',
            color: 'var(--text-primary)',
            display: 'flex',
            alignItems: 'center',
          }}>
            ALT<span style={{ color: 'var(--primary)' }}>-X</span>
          </a>
          <span className="badge badge-blue" style={{ fontSize: '9px', padding: '2px 6px' }}>
            YC W26
          </span>
        </div>

        {/* Navigation */}
        <nav style={{
          display: 'flex',
          alignItems: 'center',
          gap: '24px'
        }}>
          {['Markets', 'Products', 'APIs', 'Research', 'Docs'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              style={{
                fontSize: '13px',
                fontWeight: 500,
                color: 'var(--text-secondary)',
                transition: 'color 0.15s',
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = 'var(--primary)'}
              onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}
            >
              {item}
            </a>
          ))}
        </nav>

        {/* CTAs */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button className="btn btn-outline" style={{ height: '34px', fontSize: '10px' }}>
            Sign In
          </button>
          <button 
            className="btn btn-accent" 
            style={{ height: '34px', fontSize: '10px' }}
            onClick={onLaunchWorkstation}
          >
            Launch Workstation
            <ArrowUpRight size={13} />
          </button>
        </div>
      </div>
    </header>
  );
};
