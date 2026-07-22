import React, { useState } from 'react';
import { FileText, ArrowRight, Eye, CheckCircle2, RefreshCw } from 'lucide-react';

export const ExcelPreview: React.FC = () => {
  const [modelStatus, setModelStatus] = useState<'idle' | 'parsing' | 'completed'>('idle');
  const [activeCitation, setActiveCitation] = useState<string | null>(null);

  // Cell values that fill in
  const [cells, setCells] = useState({
    purchasePrice: '',
    ltv: '',
    dscr: '',
    equityRequired: '',
    irr: ''
  });

  const handleRunUnderwriting = () => {
    setModelStatus('parsing');
    
    // Simulate parsing stages
    setTimeout(() => {
      setCells(prev => ({ ...prev, purchasePrice: '$142,500,000' }));
    }, 1000);

    setTimeout(() => {
      setCells(prev => ({ ...prev, ltv: '65.0%', dscr: '1.35x' }));
    }, 2000);

    setTimeout(() => {
      setCells(prev => ({ ...prev, equityRequired: '$49,875,000', irr: '14.85%' }));
      setModelStatus('completed');
    }, 3200);
  };

  const handleReset = () => {
    setCells({
      purchasePrice: '',
      ltv: '',
      dscr: '',
      equityRequired: '',
      irr: ''
    });
    setModelStatus('idle');
    setActiveCitation(null);
  };

  return (
    <section id="products" style={{ padding: '64px 0', borderBottom: '1px solid var(--border-light)', background: 'var(--bg-secondary)' }}>
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header" style={{ textAlign: 'center', marginBottom: '40px' }}>
          <div className="eyebrow">EXCEL AGENT INTEGRATION</div>
          <h2 className="section-title">Institutional Underwriting Automation</h2>
          <p className="section-subtitle" style={{ margin: '8px auto 0' }}>
            Direct Excel plugin parsing complex Offering Memorandums into audited financial models. No black box AI. Every cell cited back to source pages.
          </p>
        </div>

        {/* Excel Workspace Layout */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '320px 1fr 280px',
          gap: '24px',
          height: '420px',
          border: '1px solid var(--border-medium)',
          borderRadius: 'var(--radius-lg)',
          overflow: 'hidden',
          background: 'var(--bg-primary)',
          boxShadow: 'var(--shadow-md)'
        }}>
          
          {/* Left: Source Document Panel */}
          <div style={{
            borderRight: '1px solid var(--border-light)',
            display: 'flex',
            flexDirection: 'column',
            background: 'var(--bg-secondary)',
          }}>
            <div className="pane-title">
              <FileText size={12} style={{ marginRight: '6px' }} />
              Source Material
            </div>
            
            <div style={{ padding: '16px', flex: 1, display: 'flex', flexDirection: 'column', gap: '12px', overflowY: 'auto' }}>
              <div style={{
                background: '#ffffff',
                border: '1px solid var(--border-light)',
                borderRadius: 'var(--radius-sm)',
                padding: '12px',
                fontSize: '11px',
              }}>
                <div style={{ fontWeight: 700, color: 'var(--text-primary)', marginBottom: '6px', textTransform: 'uppercase' }}>
                  offering_memorandum.pdf
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)', marginBottom: '8px' }}>
                  <span>Size: 18.4 MB</span>
                  <span>Pages: 168</span>
                </div>
                <div style={{
                  padding: '8px',
                  background: 'var(--bg-secondary)',
                  borderRadius: 'var(--radius-xs)',
                  borderLeft: '3px solid var(--primary)',
                  fontStyle: 'italic',
                  lineHeight: '1.4',
                  fontSize: '10px'
                }}>
                  "The acquisition price of 450 Lexington Ave is structured at $142,500,000. Debt terms dictate a maximum LTV constraint of 65.0% and a minimum Debt Service Coverage Ratio (DSCR) of 1.35x."
                </div>
              </div>

              {/* PDF Snippet details */}
              <div style={{ fontSize: '11px', lineHeight: '1.4', color: 'var(--text-muted)' }}>
                <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>Deal Description:</span> Commercial office space, Lexington Ave Corridor. Target equity yield 14.85% net IRR over a 10-year holding term.
              </div>
            </div>
          </div>

          {/* Center: Excel Grid */}
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div className="pane-title" style={{ background: '#217346', color: '#ffffff', borderBottom: 'none' }}>
              Microsoft Excel — 450_lexington_underwriting.xlsx
            </div>
            
            {/* Sheet Tabs */}
            <div style={{
              height: '28px',
              background: '#f3f2f1',
              borderBottom: '1px solid #d2d0ce',
              display: 'flex',
              alignItems: 'center',
              padding: '0 8px',
              fontSize: '11px',
              gap: '16px',
              color: '#323130'
            }}>
              <span style={{ fontWeight: 700, borderBottom: '2px solid #217346', height: '100%', display: 'flex', alignItems: 'center', padding: '0 4px', cursor: 'pointer' }}>
                Deal Summary
              </span>
              <span style={{ cursor: 'pointer', opacity: 0.7 }}>Cash Flows</span>
              <span style={{ cursor: 'pointer', opacity: 0.7 }}>Debt Sizing</span>
              <span style={{ cursor: 'pointer', opacity: 0.7 }}>Waterfall</span>
            </div>

            {/* Grid Layout */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px' }}>
                <thead>
                  <tr style={{ background: '#f3f2f1', color: '#323130', textAlign: 'center', height: '24px' }}>
                    <th style={{ width: '32px', border: '1px solid #d2d0ce', fontWeight: 400 }}></th>
                    <th style={{ border: '1px solid #d2d0ce', fontWeight: 600, width: '180px' }}>A</th>
                    <th style={{ border: '1px solid #d2d0ce', fontWeight: 600, width: '180px' }}>B</th>
                    <th style={{ border: '1px solid #d2d0ce', fontWeight: 600 }}>C</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { row: 1, a: 'Underwriting Parameter', b: 'Value', c: 'Citations / References' },
                    { row: 2, a: 'Purchase Price', b: cells.purchasePrice, c: cells.purchasePrice ? 'OM Page 14, Line 3' : '', citation: 'OM_p14_l3' },
                    { row: 3, a: 'Loan-to-Value (LTV)', b: cells.ltv, c: cells.ltv ? 'OM Page 28, Line 12' : '', citation: 'OM_p28_l12' },
                    { row: 4, a: 'Min DSCR Constraint', b: cells.dscr, c: cells.dscr ? 'OM Page 28, Line 14' : '', citation: 'OM_p28_l14' },
                    { row: 5, a: 'Equity Capital Required', b: cells.equityRequired, c: cells.equityRequired ? 'Calculated (Cell B2 * (1 - B3))' : '' },
                    { row: 6, a: 'Target Net IRR', b: cells.irr, c: cells.irr ? 'OM Page 45, Line 8' : '', citation: 'OM_p45_l8' }
                  ].map((row, idx) => (
                    <tr key={row.row} style={{ height: '28px' }}>
                      <td style={{ background: '#f3f2f1', border: '1px solid #d2d0ce', textAlign: 'center', color: '#605e5c', fontWeight: 600 }}>
                        {row.row}
                      </td>
                      <td style={{ 
                        border: '1px solid #d2d0ce', 
                        padding: '0 8px', 
                        background: idx === 0 ? '#faf9f8' : 'transparent',
                        fontWeight: idx === 0 ? '700' : 'normal'
                      }}>
                        {row.a}
                      </td>
                      <td className={row.b && modelStatus === 'parsing' ? 'blink-green' : ''} style={{ 
                        border: '1px solid #d2d0ce', 
                        padding: '0 8px', 
                        fontFamily: idx === 0 ? 'inherit' : 'var(--font-mono)',
                        fontWeight: idx === 0 ? '700' : 'bold',
                        color: idx === 0 ? 'inherit' : 'var(--text-primary)',
                        background: activeCitation === row.citation && row.citation ? 'var(--bg-accent)' : 'transparent',
                        transition: 'background-color 0.2s'
                      }}>
                        {row.b}
                      </td>
                      <td style={{ 
                        border: '1px solid #d2d0ce', 
                        padding: '0 8px', 
                        color: 'var(--primary)',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '10px'
                      }}>
                        {row.citation && row.c ? (
                          <button 
                            className="btn-link"
                            onClick={() => setActiveCitation(activeCitation === row.citation ? null : row.citation)}
                            style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '10px' }}
                          >
                            <Eye size={10} />
                            {row.c}
                          </button>
                        ) : (
                          row.c
                        )}
                      </td>
                    </tr>
                  ))}
                  {/* Fill empty cells */}
                  {Array.from({ length: 7 }).map((_, i) => (
                    <tr key={i + 7} style={{ height: '28px' }}>
                      <td style={{ background: '#f3f2f1', border: '1px solid #d2d0ce', textAlign: 'center', color: '#605e5c' }}>
                        {i + 7}
                      </td>
                      <td style={{ border: '1px solid #d2d0ce' }}></td>
                      <td style={{ border: '1px solid #d2d0ce' }}></td>
                      <td style={{ border: '1px solid #d2d0ce' }}></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right: AI Assistant Sidebar */}
          <div style={{
            borderLeft: '1px solid var(--border-light)',
            display: 'flex',
            flexDirection: 'column',
            background: 'var(--bg-secondary)',
          }}>
            <div className="pane-title">
              ALT-X Copilot
            </div>
            
            <div style={{ padding: '16px', flex: 1, display: 'flex', flexDirection: 'column', gap: '16px' }}>
              
              {modelStatus === 'idle' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', flex: 1 }}>
                  <p style={{ fontSize: '11px', lineHeight: '1.4' }}>
                    Click the action below to prompt the Alt-X Excel agent to parse your uploaded OM and autofill parameters.
                  </p>
                  <button 
                    className="btn btn-accent" 
                    onClick={handleRunUnderwriting}
                    style={{ width: '100%', height: '36px', fontSize: '10px' }}
                  >
                    Run Underwriting AI
                    <ArrowRight size={12} />
                  </button>
                </div>
              )}

              {modelStatus === 'parsing' && (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '16px', flex: 1, textAlign: 'center' }}>
                  <RefreshCw size={24} className="animate-spin" style={{ color: 'var(--primary)' }} />
                  <div>
                    <h5 style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-primary)' }}>Parsing Document...</h5>
                    <p style={{ fontSize: '10px', color: 'var(--text-muted)', marginTop: '4px' }}>
                      Extracting metrics & validating constraints
                    </p>
                  </div>
                </div>
              )}

              {modelStatus === 'completed' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', flex: 1 }}>
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <CheckCircle2 size={16} style={{ color: 'var(--green)' }} />
                    <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-primary)' }}>Model Completed</span>
                  </div>
                  <p style={{ fontSize: '11px', lineHeight: '1.4' }}>
                    5 deal metrics extracted with 100% auditable citations.
                  </p>
                  
                  {activeCitation && (
                    <div style={{ 
                      background: 'var(--bg-accent)', 
                      border: '1px solid var(--primary-border)',
                      borderRadius: 'var(--radius-sm)',
                      padding: '8px',
                      fontSize: '10px',
                      lineHeight: '1.4'
                    }}>
                      <strong style={{ color: 'var(--primary)', display: 'block', marginBottom: '4px' }}>
                        Source Citation:
                      </strong>
                      {activeCitation === 'OM_p14_l3' && 'Verified from Page 14, line 3 of OM pdf. Asset acquisition target amount.'}
                      {activeCitation === 'OM_p28_l12' && 'Verified from Page 28, line 12 of OM pdf. Debt structure maximum limits.'}
                      {activeCitation === 'OM_p28_l14' && 'Verified from Page 28, line 14 of OM pdf. Debt service coverage minimums.'}
                      {activeCitation === 'OM_p45_l8' && 'Verified from Page 45, line 8 of OM pdf. Target internal rate of return.'}
                    </div>
                  )}

                  <button 
                    className="btn btn-outline" 
                    onClick={handleReset}
                    style={{ width: '100%', height: '32px', fontSize: '9px', marginTop: 'auto' }}
                  >
                    Reset Worksheet
                  </button>
                </div>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
