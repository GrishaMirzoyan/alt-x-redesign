import { useRef } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { TradingTerminal } from './components/TradingTerminal';
import { MarketTable } from './components/MarketTable';
import { MultiplesChart } from './components/MultiplesChart';
import { ExcelPreview } from './components/ExcelPreview';
import { ShieldCheck, Cpu, Network } from 'lucide-react';

function App() {
  const terminalRef = useRef<HTMLDivElement>(null);

  const scrollToTerminal = () => {
    terminalRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div style={{ background: 'var(--bg-secondary)', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      
      {/* Header */}
      <Header onLaunchWorkstation={scrollToTerminal} />

      {/* Hero Section */}
      <main style={{ flex: 1 }}>
        <section 
          className="blueprint-bg" 
          style={{ 
            padding: '80px 0 64px', 
            borderBottom: '1px solid var(--border-light)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center'
          }}
        >
          <div className="container" style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            
            {/* Ticker badge */}
            <div 
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                background: 'rgba(255, 255, 255, 0.8)',
                border: '1px solid var(--border-medium)',
                padding: '6px 12px',
                borderRadius: '20px',
                fontSize: '11px',
                fontFamily: 'var(--font-mono)',
                fontWeight: 700,
                color: 'var(--text-primary)',
                marginBottom: '24px',
                boxShadow: 'var(--shadow-sm)'
              }}
            >
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--primary)', display: 'inline-block' }} />
              <span>LIVE TRADING: STRIP-PERP AT $42.50 (+2.34%)</span>
            </div>

            {/* Title */}
            <h1 
              style={{ 
                fontSize: '48px', 
                fontWeight: 800, 
                color: 'var(--text-primary)', 
                lineHeight: '1.15', 
                letterSpacing: '-0.03em',
                maxWidth: '800px',
                marginBottom: '16px'
              }}
            >
              The Private Market Exchange.<br />
              Trade Pre-IPO Perpetuals.
            </h1>

            {/* Subtitle */}
            <p 
              style={{ 
                fontSize: '16px', 
                color: 'var(--text-muted)', 
                lineHeight: '1.6', 
                maxWidth: '640px',
                marginBottom: '32px'
              }}
            >
              Institutional-grade liquidity for alternative assets. Trade SpaceX, Stripe, OpenAI, and Anthropic perpetual contracts with real-time speed, deep books, and 24/7 execution.
            </p>

            {/* CTA Actions */}
            <div style={{ display: 'flex', gap: '16px', marginBottom: '48px' }}>
              <button className="btn btn-accent" style={{ height: '42px', padding: '0 24px', fontSize: '11px' }} onClick={scrollToTerminal}>
                Open Workstation
              </button>
              <a href="#research" className="btn btn-outline" style={{ height: '42px', padding: '0 24px', fontSize: '11px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                View Performance
              </a>
            </div>

            {/* Trading terminal workstation cockpit wrapper */}
            <div ref={terminalRef} id="terminal" style={{ width: '100%', maxWidth: '1180px' }}>
              <TradingTerminal />
            </div>

          </div>
        </section>

        {/* Markets Table Section */}
        <MarketTable />

        {/* Interactive Chart Section */}
        <MultiplesChart />

        {/* Excel Integration Section */}
        <ExcelPreview />

        {/* Platform Integrity & Architecture Details */}
        <section id="apis" style={{ padding: '80px 0', borderBottom: '1px solid var(--border-light)', background: 'var(--bg-primary)' }}>
          <div className="container">
            <div className="section-header" style={{ textAlign: 'center', marginBottom: '48px' }}>
              <div className="eyebrow">EXCHANGE SPECIFICATIONS</div>
              <h2 className="section-title">Institutional Architecture</h2>
              <p className="section-subtitle" style={{ margin: '8px auto 0' }}>
                Built to match the regulatory and technical standards of global financial systems.
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '32px' }}>
              
              {/* Pillar 1 */}
              <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ 
                  width: '40px', 
                  height: '40px', 
                  borderRadius: 'var(--radius-md)', 
                  background: 'var(--bg-accent)',
                  color: 'var(--primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <ShieldCheck size={20} />
                </div>
                <h3 style={{ fontSize: '16px', fontWeight: 700, color: 'var(--text-primary)' }}>CFTC-Compliant Models</h3>
                <p style={{ fontSize: '12px', lineHeight: '1.6', color: 'var(--text-muted)' }}>
                  Clearing mechanisms backed by regulated custodians, utilizing fully funded capital pools and segregated accounts to guarantee default safety.
                </p>
              </div>

              {/* Pillar 2 */}
              <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ 
                  width: '40px', 
                  height: '40px', 
                  borderRadius: 'var(--radius-md)', 
                  background: 'var(--green-bg)',
                  color: 'var(--green)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <Cpu size={20} />
                </div>
                <h3 style={{ fontSize: '16px', fontWeight: 700, color: 'var(--text-primary)' }}>10ms Order Execution</h3>
                <p style={{ fontSize: '12px', lineHeight: '1.6', color: 'var(--text-muted)' }}>
                  High-throughput matching engines designed for low latency. Rest and amend orders instantly with zero transaction lag.
                </p>
              </div>

              {/* Pillar 3 */}
              <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ 
                  width: '40px', 
                  height: '40px', 
                  borderRadius: 'var(--radius-md)', 
                  background: 'var(--yellow-bg)',
                  color: 'var(--yellow)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <Network size={20} />
                </div>
                <h3 style={{ fontSize: '16px', fontWeight: 700, color: 'var(--text-primary)' }}>Arbitrage Arbitrated Funding</h3>
                <p style={{ fontSize: '12px', lineHeight: '1.6', color: 'var(--text-muted)' }}>
                  Continuous hourly funding rates incentivize balance between longs and shorts, locking perp contract prices to off-market secondary pricing feeds.
                </p>
              </div>

            </div>
          </div>
        </section>

        {/* CTA section */}
        <section style={{ padding: '80px 0', background: 'var(--bg-secondary)' }}>
          <div className="container" style={{ display: 'flex', justifyContent: 'center' }}>
            <div 
              className="glass-panel" 
              style={{ 
                width: '100%', 
                maxWidth: '800px', 
                textAlign: 'center', 
                padding: '48px',
                border: '1px solid var(--border-medium)',
                boxShadow: 'var(--shadow-lg)'
              }}
            >
              <h2 style={{ fontSize: '28px', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '12px', letterSpacing: '-0.02em' }}>
                Open an Alt-X Clearing Account
              </h2>
              <p style={{ fontSize: '14px', color: 'var(--text-muted)', maxWidth: '520px', margin: '0 auto 24px', lineHeight: '1.6' }}>
                Start trading pre-IPO perpetual contracts. Access low fees, leveraged accounts, and modern developer API endpoints.
              </p>
              <div style={{ display: 'flex', gap: '8px', maxWidth: '400px', margin: '0 auto' }}>
                <input 
                  type="email" 
                  placeholder="Enter institutional email..." 
                  style={{
                    flex: 1,
                    height: '38px',
                    padding: '0 12px',
                    border: '1px solid var(--border-medium)',
                    borderRadius: 'var(--radius-sm)',
                    outline: 'none',
                    fontSize: '13px',
                    background: 'var(--bg-primary)'
                  }}
                />
                <button className="btn btn-accent" style={{ height: '38px', fontSize: '10px' }}>
                  Request Invitation
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <Footer />

    </div>
  );
}

export default App;
