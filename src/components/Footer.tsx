import React from 'react';
import { ExternalLink } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer style={{
      background: 'var(--bg-primary)',
      borderTop: '1px solid var(--border-light)',
      padding: '48px 0 24px',
      marginTop: '64px',
      color: 'var(--text-muted)'
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: '2fr 1fr 1fr 1.5fr',
          gap: '32px',
          marginBottom: '40px'
        }}>
          {/* Logo & Disclosures */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '16px',
              fontWeight: 800,
              color: 'var(--text-primary)'
            }}>
              ALT<span style={{ color: 'var(--primary)' }}>-X</span>
            </div>
            <p style={{ fontSize: '11px', lineHeight: '1.6', maxWidth: '360px' }}>
              Alt-X is an institutional trading exchange for alternative asset derivatives. 
              The platform enables continuous exposure to pre-IPO stock valuations via synthetic perpetual contracts.
            </p>
            <div style={{ display: 'flex', gap: '12px', marginTop: '4px' }}>
              <a href="#" style={{ transition: 'color 0.15s' }} onMouseEnter={(e) => e.currentTarget.style.color = 'var(--primary)'} onMouseLeave={(e) => e.currentTarget.style.color = 'inherit'}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
              </a>
              <a href="#" style={{ transition: 'color 0.15s' }} onMouseEnter={(e) => e.currentTarget.style.color = 'var(--primary)'} onMouseLeave={(e) => e.currentTarget.style.color = 'inherit'}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
              </a>
            </div>
          </div>

          {/* Links 1 */}
          <div>
            <h4 style={{ color: 'var(--text-primary)', fontSize: '12px', fontFamily: 'var(--font-mono)', fontWeight: 700, textTransform: 'uppercase', marginBottom: '16px' }}>
              Platform
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '12px' }}>
              {['Markets', 'Specs', 'Pricing', 'API Docs'].map(item => (
                <li key={item}>
                  <a href={`#${item.toLowerCase().replace(' ', '-')}`} style={{ transition: 'color 0.15s' }} onMouseEnter={(e) => e.currentTarget.style.color = 'var(--primary)'} onMouseLeave={(e) => e.currentTarget.style.color = 'inherit'}>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Links 2 */}
          <div>
            <h4 style={{ color: 'var(--text-primary)', fontSize: '12px', fontFamily: 'var(--font-mono)', fontWeight: 700, textTransform: 'uppercase', marginBottom: '16px' }}>
              Institution
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '12px' }}>
              {['Clearing Models', 'Liquidity Provision', 'Custody Solutions', 'Developer Portal'].map(item => (
                <li key={item}>
                  <a href="#" style={{ transition: 'color 0.15s' }} onMouseEnter={(e) => e.currentTarget.style.color = 'var(--primary)'} onMouseLeave={(e) => e.currentTarget.style.color = 'inherit'}>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal / Contact */}
          <div>
            <h4 style={{ color: 'var(--text-primary)', fontSize: '12px', fontFamily: 'var(--font-mono)', fontWeight: 700, textTransform: 'uppercase', marginBottom: '16px' }}>
              Y Combinator
            </h4>
            <p style={{ fontSize: '11px', lineHeight: '1.6', marginBottom: '12px' }}>
              Alt-X is a Y Combinator backed company (Winter 2026 Batch). Founded by Stanford & Cornell CS alumni.
            </p>
            <a 
              href="https://www.ycombinator.com/companies/alt-x" 
              target="_blank" 
              rel="noopener noreferrer"
              style={{
                fontSize: '11px',
                fontWeight: 600,
                color: 'var(--primary)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px'
              }}
            >
              YC Company Directory
              <ExternalLink size={12} />
            </a>
          </div>
        </div>

        {/* Regulatory Disclosure Bottom */}
        <div style={{
          borderTop: '1px solid var(--border-light)',
          paddingTop: '20px',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
          fontSize: '10px',
          lineHeight: '1.5'
        }}>
          <p>
            <strong>Regulatory Notice:</strong> Alt-X is building infrastructure for alternative asset derivatives. Contracts offered on the platform are private synthetic perpetuals and are subject to regulatory clearance. Trading in financial derivatives carries a high level of risk and may not be suitable for all market participants. You may lose all of your initial margin capital.
          </p>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            color: 'var(--text-muted)',
            marginTop: '8px'
          }}>
            <span>© {new Date().getFullYear()} Alt-X Exchange. All rights reserved.</span>
            <div style={{ display: 'flex', gap: '16px' }}>
              <a href="#">Terms of Service</a>
              <a href="#">Privacy Policy</a>
              <a href="#">Disclosures</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
