import React, { useState } from 'react';
import { Search, ChevronRight, TrendingUp, TrendingDown } from 'lucide-react';

interface MarketItem {
  ticker: string;
  name: string;
  sector: string;
  price: number;
  change24h: number;
  volume24h: string;
  fundingRate: string;
  depthBid: number; // bid percentage (out of 100)
}

export const MarketTable: React.FC = () => {
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState('All');

  const markets: MarketItem[] = [
    { ticker: 'STRIP-PERP', name: 'Stripe', sector: 'Fintech', price: 42.50, change24h: 2.34, volume24h: '$18.4M', fundingRate: '+0.012%', depthBid: 54 },
    { ticker: 'SPACEX-PERP', name: 'SpaceX', sector: 'Space & Robotics', price: 135.20, change24h: 0.85, volume24h: '$42.1M', fundingRate: '-0.004%', depthBid: 48 },
    { ticker: 'OPENAI-PERP', name: 'OpenAI', sector: 'AI & ML', price: 84.75, change24h: -1.22, volume24h: '$29.7M', fundingRate: '+0.024%', depthBid: 45 },
    { ticker: 'ANTH-PERP', name: 'Anthropic', sector: 'AI & ML', price: 28.10, change24h: 4.12, volume24h: '$11.2M', fundingRate: '+0.008%', depthBid: 61 },
    { ticker: 'DATA-PERP', name: 'Databricks', sector: 'SaaS & Infra', price: 72.40, change24h: 1.05, volume24h: '$14.9M', fundingRate: '+0.010%', depthBid: 51 },
    { ticker: 'BYTE-PERP', name: 'ByteDance', sector: 'SaaS & Infra', price: 112.90, change24h: -2.15, volume24h: '$21.6M', fundingRate: '+0.015%', depthBid: 44 },
    { ticker: 'SCALE-PERP', name: 'Scale AI', sector: 'AI & ML', price: 19.45, change24h: 3.55, volume24h: '$8.2M', fundingRate: '+0.018%', depthBid: 58 },
    { ticker: 'CORE-PERP', name: 'CoreWeave', sector: 'AI & ML', price: 34.60, change24h: 0.22, volume24h: '$6.5M', fundingRate: '-0.002%', depthBid: 49 },
    { ticker: 'EPIC-PERP', name: 'Epic Games', sector: 'Fintech', price: 48.30, change24h: -0.65, volume24h: '$4.1M', fundingRate: '+0.006%', depthBid: 47 },
  ];

  const tabs = ['All', 'AI & ML', 'Fintech', 'Space & Robotics', 'SaaS & Infra'];

  // Filter logic
  const filteredMarkets = markets.filter(m => {
    const matchesSearch = m.ticker.toLowerCase().includes(search.toLowerCase()) || 
                          m.name.toLowerCase().includes(search.toLowerCase());
    const matchesTab = activeTab === 'All' || m.sector === activeTab;
    return matchesSearch && matchesTab;
  });

  return (
    <section id="markets" style={{ padding: '64px 0', background: 'var(--bg-primary)', borderBottom: '1px solid var(--border-light)' }}>
      <div className="container">
        
        {/* Section Title */}
        <div className="section-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '20px' }}>
          <div>
            <div className="eyebrow">PRE-IPO CONTRACTS</div>
            <h2 className="section-title">Markets Screener</h2>
            <p className="section-subtitle">
              Monitor active perpetual contracts across leading private technology giants. 24/7 matching, hourly funding settlements.
            </p>
          </div>

          {/* Search bar */}
          <div style={{ position: 'relative', width: '280px' }}>
            <span style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}>
              <Search size={16} />
            </span>
            <input 
              type="text" 
              placeholder="Search by asset name or ticker..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{
                width: '100%',
                height: '38px',
                paddingLeft: '36px',
                paddingRight: '16px',
                border: '1px solid var(--border-medium)',
                borderRadius: 'var(--radius-sm)',
                outline: 'none',
                fontSize: '13px',
                background: 'var(--bg-secondary)',
                transition: 'border-color 0.15s'
              }}
              onFocus={(e) => e.currentTarget.style.borderColor = 'var(--primary)'}
              onBlur={(e) => e.currentTarget.style.borderColor = 'var(--border-medium)'}
            />
          </div>
        </div>

        {/* Tab Filters */}
        <div style={{ 
          display: 'flex', 
          gap: '8px', 
          marginBottom: '20px', 
          borderBottom: '1px solid var(--border-light)', 
          paddingBottom: '12px',
          overflowX: 'auto'
        }}>
          {tabs.map((tab) => {
            const isActive = tab === activeTab;
            return (
              <button
                key={tab}
                className="btn btn-outline"
                style={{
                  height: '32px',
                  padding: '0 12px',
                  fontSize: '10px',
                  fontFamily: 'var(--font-mono)',
                  borderColor: isActive ? 'var(--primary)' : 'var(--border-light)',
                  background: isActive ? 'var(--bg-accent)' : 'transparent',
                  color: isActive ? 'var(--primary)' : 'var(--text-secondary)',
                  fontWeight: isActive ? 700 : 500
                }}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Dense Table */}
        <div className="glass-panel" style={{ padding: 0, overflowX: 'auto', border: '1px solid var(--border-light)' }}>
          <table className="dense-table" style={{ width: '100%', minWidth: '800px' }}>
            <thead>
              <tr>
                <th style={{ paddingLeft: '24px' }}>Asset</th>
                <th>Sector</th>
                <th style={{ textAlign: 'right' }}>Mark Price</th>
                <th style={{ textAlign: 'right' }}>24h Change</th>
                <th style={{ textAlign: 'right' }}>24h Volume</th>
                <th style={{ textAlign: 'right' }}>Funding Rate (h)</th>
                <th style={{ textAlign: 'center', width: '160px' }}>Order Book Depth</th>
                <th style={{ textAlign: 'center', paddingRight: '24px' }}>Execution</th>
              </tr>
            </thead>
            <tbody>
              {filteredMarkets.map((m) => {
                const isGreen = m.change24h >= 0;
                return (
                  <tr key={m.ticker}>
                    <td style={{ paddingLeft: '24px', paddingTop: '12px', paddingBottom: '12px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div style={{ 
                          width: '28px', 
                          height: '28px', 
                          borderRadius: 'var(--radius-sm)', 
                          background: 'var(--bg-tertiary)',
                          color: 'var(--text-primary)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontFamily: 'var(--font-mono)',
                          fontSize: '10px',
                          fontWeight: 700,
                          border: '1px solid var(--border-light)'
                        }}>
                          {m.ticker.slice(0, 2)}
                        </div>
                        <div>
                          <div style={{ fontWeight: 700, color: 'var(--text-primary)', fontSize: '13px' }}>{m.name}</div>
                          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--text-muted)' }}>{m.ticker}</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                      {m.sector}
                    </td>
                    <td style={{ textAlign: 'right', fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--text-primary)' }}>
                      ${m.price.toFixed(2)}
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <span className={`badge ${isGreen ? 'badge-green' : 'badge-red'}`} style={{ gap: '4px' }}>
                        {isGreen ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
                        {isGreen ? '+' : ''}{m.change24h}%
                      </span>
                    </td>
                    <td style={{ textAlign: 'right', fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)' }}>
                      {m.volume24h}
                    </td>
                    <td style={{ textAlign: 'right', fontFamily: 'var(--font-mono)', color: isGreen ? 'var(--green)' : 'var(--red)' }}>
                      {m.fundingRate}
                    </td>
                    {/* Order book depth bar */}
                    <td>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', padding: '0 8px' }}>
                        <div style={{ 
                          height: '6px', 
                          width: '100%', 
                          background: 'var(--red-bg)', 
                          borderRadius: '3px',
                          overflow: 'hidden',
                          display: 'flex'
                        }}>
                          <div style={{ width: `${m.depthBid}%`, background: 'var(--green)', height: '100%' }} />
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '9px', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
                          <span>{m.depthBid}% Bid</span>
                          <span>{100 - m.depthBid}% Ask</span>
                        </div>
                      </div>
                    </td>
                    <td style={{ textAlign: 'center', paddingRight: '24px' }}>
                      <a 
                        href="#terminal"
                        className="btn btn-primary"
                        style={{
                          height: '28px',
                          padding: '0 12px',
                          fontSize: '9px',
                        }}
                      >
                        Trade
                        <ChevronRight size={12} />
                      </a>
                    </td>
                  </tr>
                );
              })}
              {filteredMarkets.length === 0 && (
                <tr>
                  <td colSpan={8} style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '40px 0' }}>
                    No contracts matched your search criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

      </div>
    </section>
  );
};
