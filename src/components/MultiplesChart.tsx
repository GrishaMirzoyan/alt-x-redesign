import React, { useState } from 'react';
import { HelpCircle, Layers, TrendingUp } from 'lucide-react';

interface ChartPoint {
  year: number;
  val: number;
  label: string;
  isPublic: boolean;
}

export const MultiplesChart: React.FC = () => {
  const [hoveredPoint, setHoveredPoint] = useState<ChartPoint | null>(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });

  const data: ChartPoint[] = [
    { year: 2012.0, val: 32.5, label: 'Private Series B Funding', isPublic: false },
    { year: 2013.8, val: 57.5, label: 'Private Series C Funding', isPublic: false },
    { year: 2014.0, val: 8.75, label: 'Option Grant Price', isPublic: false },
    { year: 2014.3, val: 101.8, label: 'Series D Funding Round', isPublic: false },
    { year: 2015.5, val: 232.7, label: 'Series E Funding Round', isPublic: false },
    { year: 2015.9, val: 232.7, label: 'Fidelity Mutual Fund Mark', isPublic: false },
    { year: 2016.5, val: 305.8, label: 'Fidelity Revaluation Mark', isPublic: false },
    { year: 2016.7, val: 262.5, label: 'Series F Funding Round', isPublic: false },
    { year: 2017.9, val: 235.5, label: 'Internal Valuation Mark', isPublic: false },
    { year: 2018.5, val: 302.8, label: 'Fidelity Revaluation Mark', isPublic: false },
    { year: 2018.9, val: 234.4, label: 'Internal Accounting Mark', isPublic: false },
    { year: 2019.5, val: 264.5, label: 'Fidelity Revaluation Mark', isPublic: false },
    { year: 2020.0, val: 150.0, label: '409A Board Valuation', isPublic: false },
    { year: 2020.3, val: 70.9, label: 'Warrant Price (COVID Low)', isPublic: false },
    { year: 2020.5, val: 186.7, label: 'Fidelity Mark Rebound', isPublic: false },
    { year: 2020.9, val: 734.0, label: 'IPO Listing Event (Dec 2020)', isPublic: true },
    // Public multiples
    { year: 2021.0, val: 918.1, label: 'Public Market Price Peak', isPublic: true },
    { year: 2021.5, val: 720.0, label: 'Public Market Trading', isPublic: true },
    { year: 2022.0, val: 769.8, label: 'Public Market Trading', isPublic: true },
    { year: 2022.5, val: 445.4, label: 'Public Market Correction', isPublic: true },
    { year: 2023.0, val: 555.5, label: 'Public Market Recovery', isPublic: true },
    { year: 2023.5, val: 760.9, label: 'Public Market Trading', isPublic: true },
    { year: 2024.0, val: 824.7, label: 'Public Market Trading', isPublic: true },
    { year: 2024.5, val: 724.6, label: 'Public Market Trading', isPublic: true },
    { year: 2025.0, val: 655.8, label: 'Public Market Trading', isPublic: true },
    { year: 2025.5, val: 661.7, label: 'Public Market Trading', isPublic: true },
    { year: 2026.0, val: 694.3, label: 'Today’s Valuation Multiple', isPublic: true }
  ];

  // SVG dimensions
  const svgWidth = 720;
  const svgHeight = 360;
  const margin = { top: 30, right: 30, bottom: 40, left: 50 };
  const plotWidth = svgWidth - margin.left - margin.right;
  const plotHeight = svgHeight - margin.top - margin.bottom;

  // Scales
  const minYear = 2012;
  const maxYear = 2026;
  const maxVal = 1000;

  const getX = (year: number) => {
    return margin.left + ((year - minYear) / (maxYear - minYear)) * plotWidth;
  };

  const getY = (val: number) => {
    return margin.top + plotHeight - (val / maxVal) * plotHeight;
  };

  // Convert points to SVG path strings
  const getPathString = (points: ChartPoint[]) => {
    if (points.length === 0) return '';
    return points.reduce((acc, p, i) => {
      const x = getX(p.year);
      const y = getY(p.val);
      return i === 0 ? `M ${x} ${y}` : `${acc} L ${x} ${y}`;
    }, '');
  };

  const privatePoints = data.filter(p => !p.isPublic || p.year === 2020.9);
  const publicPoints = data.filter(p => p.isPublic);

  const ipoX = getX(2020.9);

  // Mouse move handler to detect nearest point
  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;

    // Find nearest point along x-axis
    let nearest: ChartPoint | null = null;
    let minDist = Infinity;

    data.forEach(p => {
      const px = getX(p.year);
      const dist = Math.abs(px - mouseX);
      if (dist < minDist && dist < 30) {
        minDist = dist;
        nearest = p;
      }
    });

    if (nearest) {
      setHoveredPoint(nearest);
      setTooltipPos({ 
        x: getX((nearest as ChartPoint).year) + rect.left - 50, 
        y: getY((nearest as ChartPoint).val) + rect.top - 70 
      });
    } else {
      setHoveredPoint(null);
    }
  };

  return (
    <section id="research" style={{ padding: '64px 0', borderBottom: '1px solid var(--border-light)' }}>
      <div className="container" style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: '48px', alignItems: 'center' }}>
        
        {/* Left Side: Editorial */}
        <div>
          <div className="eyebrow">CONTINUOUS LIQUIDITY</div>
          <h2 style={{ fontSize: '28px', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '16px', letterSpacing: '-0.02em' }}>
            Bridging Private Marks to Public Pricing
          </h2>
          <p style={{ fontSize: '13px', lineHeight: '1.6', color: 'var(--text-secondary)', marginBottom: '20px' }}>
            Traditionally, investing in alternative assets meant locking up capital for 10+ years. Valuations were opaque—set only by occasional fundings or subjective fund marks.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', gap: '12px' }}>
              <div style={{ 
                width: '32px', 
                height: '32px', 
                borderRadius: 'var(--radius-sm)', 
                background: 'var(--bg-accent)',
                color: 'var(--primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}>
                <Layers size={16} />
              </div>
              <div>
                <h4 style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '4px' }}>
                  Pre-IPO Option Spreads
                </h4>
                <p style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                  Express immediate bull or bear sentiments on high-value private companies without waiting for liquidity events.
                </p>
              </div>
            </div>
            
            <div style={{ display: 'flex', gap: '12px' }}>
              <div style={{ 
                width: '32px', 
                height: '32px', 
                borderRadius: 'var(--radius-sm)', 
                background: 'var(--green-bg)',
                color: 'var(--green)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}>
                <TrendingUp size={16} />
              </div>
              <div>
                <h4 style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '4px' }}>
                  Dynamic Multiples Trading
                </h4>
                <p style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                  Capitalize on the valuation arbitrage between private market marks (Series D/E/F) and actual public listing metrics.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Interactive Chart */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-light)',
            padding: '12px 16px',
            borderRadius: 'var(--radius-sm)'
          }}>
            <div style={{ display: 'flex', gap: '16px', fontSize: '11px', fontFamily: 'var(--font-mono)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ display: 'inline-block', width: '12px', height: '3px', background: 'var(--primary)' }} />
                <span>Pre-IPO Marks</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ display: 'inline-block', width: '12px', height: '3px', background: 'var(--border-dark)' }} />
                <span>Post-IPO Price</span>
              </div>
            </div>
            <div style={{ fontSize: '10px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <HelpCircle size={12} />
              <span>Hover chart to view historical milestones</span>
            </div>
          </div>

          <div className="glass-panel" style={{ padding: '16px', background: '#ffffff', border: '1px solid var(--border-light)', position: 'relative' }}>
            <svg 
              width="100%" 
              height="100%" 
              viewBox={`0 0 ${svgWidth} ${svgHeight}`}
              onMouseMove={handleMouseMove}
              onMouseLeave={() => setHoveredPoint(null)}
              style={{ overflow: 'visible', cursor: 'crosshair' }}
            >
              {/* Y Axis Grid lines & labels */}
              {[0, 200, 400, 600, 800, 1000].map(yVal => {
                const y = getY(yVal);
                return (
                  <g key={yVal}>
                    <line x1={margin.left} y1={y} x2={svgWidth - margin.right} y2={y} stroke="#f1f5f9" strokeWidth="1" />
                    <text 
                      x={margin.left - 10} 
                      y={y + 3} 
                      textAnchor="end" 
                      fontFamily="var(--font-mono)" 
                      fontSize="9px" 
                      fill="var(--text-muted)"
                    >
                      {yVal}x
                    </text>
                  </g>
                );
              })}

              {/* X Axis labels */}
              {[2012, 2014, 2016, 2018, 2020, 2022, 2024, 2026].map(year => {
                const x = getX(year);
                return (
                  <g key={year}>
                    <line x1={x} y1={margin.top} x2={x} y2={svgHeight - margin.bottom} stroke="#f1f5f9" strokeWidth="1" />
                    <text 
                      x={x} 
                      y={svgHeight - margin.bottom + 18} 
                      textAnchor="middle" 
                      fontFamily="var(--font-mono)" 
                      fontSize="9px" 
                      fill="var(--text-muted)"
                    >
                      {year === 2026 ? 'TODAY' : year}
                    </text>
                  </g>
                );
              })}

              {/* IPO Event Vertical Line */}
              <line 
                x1={ipoX} 
                y1={margin.top} 
                x2={ipoX} 
                y2={svgHeight - margin.bottom} 
                stroke="var(--border-medium)" 
                strokeWidth="1.5" 
                strokeDasharray="4 4" 
              />
              <text 
                x={ipoX - 6} 
                y={margin.top + 16} 
                textAnchor="end" 
                fontFamily="var(--font-mono)" 
                fontSize="9px" 
                fontWeight="700"
                fill="var(--text-muted)"
                transform={`rotate(-90, ${ipoX - 6}, ${margin.top + 16})`}
              >
                IPO LISTING
              </text>

              {/* Background gradient shading for Private space */}
              <path 
                d={`M ${getX(2012)} ${getY(0)} L ${getPathString(privatePoints).slice(2)} L ${ipoX} ${getY(0)} Z`}
                fill="rgba(37, 99, 243, 0.03)"
              />

              {/* Background gradient shading for Public space */}
              <path 
                d={`M ${ipoX} ${getY(0)} L ${getPathString(publicPoints).slice(2)} L ${getX(2026)} ${getY(0)} Z`}
                fill="rgba(15, 23, 42, 0.02)"
              />

              {/* Pre-IPO Path line */}
              <path 
                d={getPathString(privatePoints)} 
                fill="none" 
                stroke="var(--primary)" 
                strokeWidth="2.5" 
              />

              {/* Post-IPO Path line */}
              <path 
                d={getPathString(publicPoints)} 
                fill="none" 
                stroke="var(--border-dark)" 
                strokeWidth="2.5" 
              />

              {/* Data points dots */}
              {data.map((p, i) => {
                const isHovered = hoveredPoint && hoveredPoint.year === p.year;
                return (
                  <circle
                    key={i}
                    cx={getX(p.year)}
                    cy={getY(p.val)}
                    r={isHovered ? 6 : p.year === 2020.9 ? 5 : 2}
                    fill={p.year === 2020.9 ? 'var(--yellow)' : p.isPublic ? 'var(--border-dark)' : 'var(--primary)'}
                    stroke="#ffffff"
                    strokeWidth={isHovered ? 2 : 1}
                    style={{ transition: 'r 0.1s, stroke-width 0.1s' }}
                  />
                );
              })}
            </svg>

            {/* Custom Tooltip */}
            {hoveredPoint && (
              <div style={{
                position: 'fixed',
                left: `${tooltipPos.x}px`,
                top: `${tooltipPos.y}px`,
                background: 'var(--border-dark)',
                color: '#ffffff',
                padding: '8px 12px',
                borderRadius: 'var(--radius-sm)',
                boxShadow: 'var(--shadow-lg)',
                pointerEvents: 'none',
                zIndex: 100,
                display: 'flex',
                flexDirection: 'column',
                gap: '4px',
                fontFamily: 'var(--font-mono)',
                fontSize: '10px'
              }}>
                <span style={{ color: 'var(--primary-border)', fontWeight: 700 }}>
                  {hoveredPoint.label}
                </span>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '20px' }}>
                  <span>Year: {Math.floor(hoveredPoint.year)}</span>
                  <span style={{ color: '#22c55e', fontWeight: 700 }}>
                    Multiple: {hoveredPoint.val.toFixed(1)}x
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

      </div>
    </section>
  );
};
