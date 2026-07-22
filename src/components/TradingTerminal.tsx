import { useState, useEffect, useRef } from 'react';
import { DollarSign, ShieldAlert, ArrowUpDown, ChevronRight, Activity } from 'lucide-react';

interface Asset {
  name: string;
  ticker: string;
  price: number;
  prevPrice: number;
  change: number;
  volume24h: string;
  fundingRate: string;
  history: number[]; // closing prices
}

interface Position {
  ticker: string;
  side: 'LONG' | 'SHORT';
  size: number; // in USD
  entryPrice: number;
  markPrice: number;
  leverage: number;
}

export const TradingTerminal: React.FC = () => {
  // Mock assets
  const [assets, setAssets] = useState<Asset[]>([
    { name: 'Stripe', ticker: 'STRIP-PERP', price: 42.50, prevPrice: 42.50, change: 2.34, volume24h: '$18.4M', fundingRate: '+0.012%', history: [41.2, 41.5, 41.3, 41.8, 42.1, 41.9, 42.3, 42.5] },
    { name: 'SpaceX', ticker: 'SPACEX-PERP', price: 135.20, prevPrice: 135.20, change: 0.85, volume24h: '$42.1M', fundingRate: '-0.004%', history: [134.1, 134.5, 134.3, 134.8, 135.0, 134.9, 135.1, 135.2] },
    { name: 'OpenAI', ticker: 'OPENAI-PERP', price: 84.75, prevPrice: 84.75, change: -1.22, volume24h: '$29.7M', fundingRate: '+0.024%', history: [86.2, 85.8, 85.9, 85.2, 85.0, 84.6, 84.9, 84.75] },
    { name: 'Anthropic', ticker: 'ANTH-PERP', price: 28.10, prevPrice: 28.10, change: 4.12, volume24h: '$11.2M', fundingRate: '+0.008%', history: [26.8, 27.1, 27.0, 27.5, 27.8, 27.6, 27.9, 28.1] },
    { name: 'Databricks', ticker: 'DATA-PERP', price: 72.40, prevPrice: 72.40, change: 1.05, volume24h: '$14.9M', fundingRate: '+0.010%', history: [71.5, 71.8, 71.6, 72.1, 72.3, 72.0, 72.2, 72.4] },
  ]);

  const [selectedTicker, setSelectedTicker] = useState<string>('STRIP-PERP');
  const [positions, setPositions] = useState<Position[]>([
    { ticker: 'STRIP-PERP', side: 'LONG', size: 10000, entryPrice: 41.80, markPrice: 42.50, leverage: 5 },
    { ticker: 'SPACEX-PERP', side: 'SHORT', size: 25000, entryPrice: 135.50, markPrice: 135.20, leverage: 10 },
  ]);

  // Order ticket state
  const [side, setSide] = useState<'LONG' | 'SHORT'>('LONG');
  const [orderType, setOrderType] = useState<'LIMIT' | 'MARKET'>('MARKET');
  const [priceInput, setPriceInput] = useState<string>('42.50');
  const [sizeInput, setSizeInput] = useState<string>('5000');
  const [leverage, setLeverage] = useState<number>(5);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [lastBlinkedTicker, setLastBlinkedTicker] = useState<string>('');
  const [blinkDirection, setBlinkDirection] = useState<'up' | 'down'>('up');

  const selectedAsset = assets.find(a => a.ticker === selectedTicker) || assets[0];

  // Sync price input when asset changes
  useEffect(() => {
    setPriceInput(selectedAsset.price.toFixed(2));
  }, [selectedTicker]);

  // Live simulation of price updates
  useEffect(() => {
    const interval = setInterval(() => {
      // Pick a random asset to update
      const randomIndex = Math.floor(Math.random() * assets.length);
      const asset = assets[randomIndex];
      
      const changeAmount = (Math.random() - 0.49) * (asset.price * 0.005); // slightly upward drift
      const newPrice = Number((asset.price + changeAmount).toFixed(2));
      const up = newPrice > asset.price;
      
      setAssets(prev => prev.map((a, i) => {
        if (i === randomIndex) {
          // Keep a short history size of 15
          const newHist = [...a.history];
          newHist[newHist.length - 1] = newPrice;
          
          return {
            ...a,
            prevPrice: a.price,
            price: newPrice,
            change: Number((a.change + (changeAmount / a.price) * 100).toFixed(2)),
            history: newHist
          };
        }
        return a;
      }));

      // Flash watchlists row if visible
      setLastBlinkedTicker(asset.ticker);
      setBlinkDirection(up ? 'up' : 'down');

      // Update position mark prices
      setPositions(prev => prev.map(pos => {
        if (pos.ticker === asset.ticker) {
          return {
            ...pos,
            markPrice: newPrice
          };
        }
        return pos;
      }));
    }, 2500);

    return () => clearInterval(interval);
  }, [assets]);

  // Canvas drawing for the candlestick chart
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // High DPI scaling
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    const width = rect.width;
    const height = rect.height;

    // Clear canvas
    ctx.clearRect(0, 0, width, height);

    // Draw grid
    ctx.strokeStyle = '#f1f5f9';
    ctx.lineWidth = 1;
    const gridCols = 8;
    const gridRows = 5;
    
    for (let i = 1; i < gridCols; i++) {
      const x = (width / gridCols) * i;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let i = 1; i < gridRows; i++) {
      const y = (height / gridRows) * i;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Generate mock candlestick elements from asset history
    const history = selectedAsset.history;
    const minVal = Math.min(...history) * 0.995;
    const maxVal = Math.max(...history) * 1.005;
    const range = maxVal - minVal;

    const padX = 40;
    const padY = 20;
    const chartWidth = width - padX * 1.5;
    const chartHeight = height - padY * 2;

    const convertPriceToY = (price: number) => {
      return height - padY - ((price - minVal) / range) * chartHeight;
    };

    const candleWidth = Math.floor(chartWidth / 12);
    const spacing = 15;

    // Draw mock candles
    history.forEach((close, index) => {
      // Create synthetic open, high, low
      const open = index === 0 ? close * 1.002 : history[index - 1];
      const isUp = close >= open;
      
      const high = Math.max(open, close) + (Math.random() * (close * 0.002));
      const low = Math.min(open, close) - (Math.random() * (close * 0.002));

      const x = padX + index * (candleWidth + spacing);
      const yOpen = convertPriceToY(open);
      const yClose = convertPriceToY(close);
      const yHigh = convertPriceToY(high);
      const yLow = convertPriceToY(low);

      // Draw wick
      ctx.strokeStyle = isUp ? 'var(--green)' : 'var(--red)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(x + candleWidth / 2, yHigh);
      ctx.lineTo(x + candleWidth / 2, yLow);
      ctx.stroke();

      // Draw body
      ctx.fillStyle = isUp ? 'var(--green)' : 'var(--red)';
      if (isUp) {
        ctx.fillRect(x, yClose, candleWidth, yOpen - yClose || 1);
      } else {
        ctx.fillRect(x, yOpen, candleWidth, yClose - yOpen || 1);
      }
    });

    // Draw horizontal current price line
    const curPriceY = convertPriceToY(selectedAsset.price);
    ctx.strokeStyle = 'var(--primary)';
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(padX, curPriceY);
    ctx.lineTo(width - padX * 0.5, curPriceY);
    ctx.stroke();
    ctx.setLineDash([]);

    // Draw current price tag on right scale
    ctx.fillStyle = 'var(--primary)';
    ctx.fillRect(width - padX - 5, curPriceY - 9, padX + 5, 18);
    ctx.fillStyle = '#ffffff';
    ctx.font = `bold 10px var(--font-mono)`;
    ctx.textAlign = 'center';
    ctx.fillText(selectedAsset.price.toFixed(2), width - padX + 15, curPriceY + 3);

  }, [selectedAsset, selectedAsset.price]);

  // Handle placing a trade
  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const size = parseFloat(sizeInput);
    const price = orderType === 'MARKET' ? selectedAsset.price : parseFloat(priceInput);

    if (isNaN(size) || size <= 0) return;

    // Check if position already exists
    const existing = positions.find(p => p.ticker === selectedTicker && p.side === side);
    
    if (existing) {
      setPositions(prev => prev.map(p => {
        if (p.ticker === selectedTicker && p.side === side) {
          const newSize = p.size + size;
          // Calculate weighted entry price
          const newEntry = ((p.entryPrice * p.size) + (price * size)) / newSize;
          return { ...p, size: newSize, entryPrice: Number(newEntry.toFixed(2)) };
        }
        return p;
      }));
    } else {
      const newPos: Position = {
        ticker: selectedTicker,
        side: side,
        size: size,
        entryPrice: price,
        markPrice: selectedAsset.price,
        leverage: leverage
      };
      setPositions(prev => [newPos, ...prev]);
    }
  };

  const handleClosePosition = (ticker: string, posSide: 'LONG' | 'SHORT') => {
    setPositions(prev => prev.filter(p => !(p.ticker === ticker && p.side === posSide)));
  };

  return (
    <div className="terminal-window" style={{ marginTop: '24px' }}>
      {/* Header bar */}
      <div className="terminal-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div className="terminal-header-dots">
            <div className="terminal-dot red" />
            <div className="terminal-dot yellow" />
            <div className="terminal-dot green" />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)' }}>
            <span>Terminal</span>
            <ChevronRight size={10} />
            <span style={{ color: 'var(--text-primary)', fontWeight: 700 }}>
              {selectedAsset.name} / {selectedAsset.ticker}
            </span>
            <span className="badge badge-blue">Beta</span>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--green)' }} />
            <span style={{ fontSize: '10px' }}>Live Feed</span>
          </div>
          <span style={{ color: 'var(--text-muted)' }}>v1.4.2</span>
        </div>
      </div>

      {/* Main layout */}
      <div className="terminal-body">
        
        {/* Left Pane: Watchlist */}
        <div className="terminal-pane">
          <div className="pane-title">
            <Activity size={12} style={{ marginRight: '6px' }} />
            Market Watchlist
          </div>
          <div style={{ overflowY: 'auto', flex: 1 }}>
            <table className="dense-table">
              <thead>
                <tr>
                  <th>Ticker</th>
                  <th style={{ textAlign: 'right' }}>Price</th>
                  <th style={{ textAlign: 'right' }}>24h%</th>
                </tr>
              </thead>
              <tbody>
                {assets.map((asset) => {
                  const isSelected = asset.ticker === selectedTicker;
                  const isBlinked = asset.ticker === lastBlinkedTicker;
                  const rowClass = isSelected 
                    ? 'selected-row' 
                    : isBlinked 
                      ? (blinkDirection === 'up' ? 'blink-green' : 'blink-red') 
                      : '';

                  return (
                    <tr 
                      key={asset.ticker} 
                      className={rowClass}
                      onClick={() => setSelectedTicker(asset.ticker)}
                      style={{ 
                        cursor: 'pointer',
                        background: isSelected ? 'var(--bg-accent)' : 'transparent',
                        transition: 'background-color 0.15s'
                      }}
                    >
                      <td style={{ fontWeight: isSelected ? 700 : 500 }}>
                        <div style={{ display: 'flex', flexDirection: 'column' }}>
                          <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{asset.ticker}</span>
                          <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>{asset.name}</span>
                        </div>
                      </td>
                      <td style={{ textAlign: 'right', fontFamily: 'var(--font-mono)', fontWeight: 600 }}>
                        ${asset.price.toFixed(2)}
                      </td>
                      <td style={{ 
                        textAlign: 'right', 
                        fontFamily: 'var(--font-mono)',
                        color: asset.change >= 0 ? 'var(--green)' : 'var(--red)',
                        fontWeight: 600
                      }}>
                        {asset.change >= 0 ? '+' : ''}{asset.change}%
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Center Pane: Chart & Details */}
        <div className="terminal-pane">
          {/* Statistics summary top bar */}
          <div style={{ 
            height: '48px', 
            borderBottom: '1px solid var(--border-light)', 
            display: 'grid', 
            gridTemplateColumns: 'repeat(4, 1fr)',
            alignItems: 'center', 
            padding: '0 16px',
            background: 'var(--bg-secondary)',
          }}>
            <div>
              <div style={{ fontSize: '9px', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>MARK PRICE</div>
              <div style={{ fontSize: '14px', fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--text-primary)' }}>
                ${selectedAsset.price.toFixed(2)}
              </div>
            </div>
            <div>
              <div style={{ fontSize: '9px', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>24H CHANGE</div>
              <div style={{ 
                fontSize: '14px', 
                fontFamily: 'var(--font-mono)', 
                fontWeight: 700, 
                color: selectedAsset.change >= 0 ? 'var(--green)' : 'var(--red)' 
              }}>
                {selectedAsset.change >= 0 ? '+' : ''}{selectedAsset.change}%
              </div>
            </div>
            <div>
              <div style={{ fontSize: '9px', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>24H VOLUME</div>
              <div style={{ fontSize: '14px', fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--text-primary)' }}>
                {selectedAsset.volume24h}
              </div>
            </div>
            <div>
              <div style={{ fontSize: '9px', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>FUNDING RATE</div>
              <div style={{ 
                fontSize: '14px', 
                fontFamily: 'var(--font-mono)', 
                fontWeight: 700, 
                color: selectedAsset.fundingRate.startsWith('+') ? 'var(--green)' : 'var(--red)'
              }}>
                {selectedAsset.fundingRate} <span style={{ fontSize: '9px', color: 'var(--text-muted)' }}>/hr</span>
              </div>
            </div>
          </div>

          {/* Canvas Chart */}
          <div style={{ flex: 1, position: 'relative', minHeight: '260px' }}>
            <canvas ref={canvasRef} style={{ width: '100%', height: '100%', display: 'block' }} />
          </div>

          {/* Positions blotter at bottom */}
          <div style={{ borderTop: '1px solid var(--border-light)', minHeight: '180px', display: 'flex', flexDirection: 'column' }}>
            <div className="pane-title">
              <ArrowUpDown size={12} style={{ marginRight: '6px' }} />
              Open Positions ({positions.length})
            </div>
            <div style={{ overflowY: 'auto', flex: 1 }}>
              <table className="dense-table">
                <thead>
                  <tr>
                    <th>Ticker</th>
                    <th>Side</th>
                    <th>Leverage</th>
                    <th style={{ textAlign: 'right' }}>Size (USD)</th>
                    <th style={{ textAlign: 'right' }}>Entry Price</th>
                    <th style={{ textAlign: 'right' }}>Mark Price</th>
                    <th style={{ textAlign: 'right' }}>Unrealized P&L</th>
                    <th style={{ textAlign: 'center' }}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {positions.map((pos, index) => {
                    const isLong = pos.side === 'LONG';
                    const diff = isLong 
                      ? (pos.markPrice - pos.entryPrice) / pos.entryPrice 
                      : (pos.entryPrice - pos.markPrice) / pos.entryPrice;
                    
                    const pnlVal = pos.size * diff * pos.leverage;
                    const pnlPct = diff * pos.leverage * 100;
                    
                    const isProfit = pnlVal >= 0;

                    return (
                      <tr key={index}>
                        <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{pos.ticker}</td>
                        <td>
                          <span className={`badge ${isLong ? 'badge-green' : 'badge-red'}`}>
                            {pos.side}
                          </span>
                        </td>
                        <td style={{ fontFamily: 'var(--font-mono)' }}>{pos.leverage}x</td>
                        <td style={{ textAlign: 'right', fontFamily: 'var(--font-mono)' }}>
                          ${pos.size.toLocaleString()}
                        </td>
                        <td style={{ textAlign: 'right', fontFamily: 'var(--font-mono)' }}>
                          ${pos.entryPrice.toFixed(2)}
                        </td>
                        <td style={{ textAlign: 'right', fontFamily: 'var(--font-mono)' }}>
                          ${pos.markPrice.toFixed(2)}
                        </td>
                        <td style={{ 
                          textAlign: 'right', 
                          fontFamily: 'var(--font-mono)',
                          color: isProfit ? 'var(--green)' : 'var(--red)',
                          fontWeight: 700
                        }}>
                          {isProfit ? '+' : ''}${pnlVal.toFixed(2)} ({isProfit ? '+' : ''}{pnlPct.toFixed(2)}%)
                        </td>
                        <td style={{ textAlign: 'center' }}>
                          <button 
                            className="btn btn-outline"
                            style={{ padding: '2px 8px', height: '24px', fontSize: '9px' }}
                            onClick={() => handleClosePosition(pos.ticker, pos.side)}
                          >
                            Close
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                  {positions.length === 0 && (
                    <tr>
                      <td colSpan={8} style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '24px 0' }}>
                        No open positions. Use the order ticket on the right to enter trades.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Pane: Order Ticket */}
        <div className="terminal-pane">
          <div className="pane-title">
            <DollarSign size={12} style={{ marginRight: '6px' }} />
            New Order Ticket
          </div>
          
          <form onSubmit={handlePlaceOrder} style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '16px', flex: 1 }}>
            
            {/* Buy/Sell tab buttons */}
            <div style={{ display: 'flex', border: '1px solid var(--border-light)', borderRadius: 'var(--radius-sm)', padding: '2px' }}>
              <button
                type="button"
                className="btn"
                style={{
                  flex: 1,
                  height: '32px',
                  background: side === 'LONG' ? 'var(--green)' : 'transparent',
                  color: side === 'LONG' ? 'white' : 'var(--text-secondary)',
                  borderRadius: 'var(--radius-xs)',
                  fontSize: '10px'
                }}
                onClick={() => setSide('LONG')}
              >
                LONG / BUY
              </button>
              <button
                type="button"
                className="btn"
                style={{
                  flex: 1,
                  height: '32px',
                  background: side === 'SHORT' ? 'var(--red)' : 'transparent',
                  color: side === 'SHORT' ? 'white' : 'var(--text-secondary)',
                  borderRadius: 'var(--radius-xs)',
                  fontSize: '10px'
                }}
                onClick={() => setSide('SHORT')}
              >
                SHORT / SELL
              </button>
            </div>

            {/* Limit / Market selectors */}
            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                type="button"
                className="btn btn-outline"
                style={{
                  flex: 1,
                  height: '28px',
                  fontSize: '9px',
                  borderColor: orderType === 'MARKET' ? 'var(--primary)' : 'var(--border-medium)',
                  background: orderType === 'MARKET' ? 'var(--bg-accent)' : 'transparent',
                  color: orderType === 'MARKET' ? 'var(--primary)' : 'var(--text-secondary)'
                }}
                onClick={() => setOrderType('MARKET')}
              >
                Market Order
              </button>
              <button
                type="button"
                className="btn btn-outline"
                style={{
                  flex: 1,
                  height: '28px',
                  fontSize: '9px',
                  borderColor: orderType === 'LIMIT' ? 'var(--primary)' : 'var(--border-medium)',
                  background: orderType === 'LIMIT' ? 'var(--bg-accent)' : 'transparent',
                  color: orderType === 'LIMIT' ? 'var(--primary)' : 'var(--text-secondary)'
                }}
                onClick={() => setOrderType('LIMIT')}
              >
                Limit Order
              </button>
            </div>

            {/* Price input (only for Limit) */}
            {orderType === 'LIMIT' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <span style={{ fontSize: '10px', fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--text-muted)' }}>
                  LIMIT PRICE
                </span>
                <div className="number-input-wrapper">
                  <span className="number-input-prefix">$</span>
                  <input
                    type="number"
                    step="0.01"
                    className="number-input"
                    value={priceInput}
                    onChange={(e) => setPriceInput(e.target.value)}
                  />
                  <span className="number-input-suffix">USD</span>
                </div>
              </div>
            )}

            {/* Size Input */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <span style={{ fontSize: '10px', fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--text-muted)' }}>
                ORDER VALUE (USD)
              </span>
              <div className="number-input-wrapper">
                <span className="number-input-prefix">$</span>
                <input
                  type="number"
                  className="number-input"
                  value={sizeInput}
                  onChange={(e) => setSizeInput(e.target.value)}
                  placeholder="0.00"
                />
                <span className="number-input-suffix">USD</span>
              </div>
            </div>

            {/* Leverage selector slider */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10px', fontFamily: 'var(--font-mono)', fontWeight: 700 }}>
                <span style={{ color: 'var(--text-muted)' }}>LEVERAGE</span>
                <span style={{ color: 'var(--primary)' }}>{leverage}x</span>
              </div>
              <div 
                className="leverage-track"
                onClick={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
                  // map to leverage ranges: 1, 2, 5, 10, 15, 20
                  const steps = [1, 2, 5, 10, 15, 20];
                  const index = Math.round(pct * (steps.length - 1));
                  setLeverage(steps[index]);
                }}
              >
                <div 
                  className="leverage-fill" 
                  style={{ width: `${(leverage === 1 ? 0 : leverage === 2 ? 0.2 : leverage === 5 ? 0.4 : leverage === 10 ? 0.6 : leverage === 15 ? 0.8 : 1) * 100}%` }} 
                />
                <div 
                  className="leverage-handle" 
                  style={{ left: `${(leverage === 1 ? 0 : leverage === 2 ? 0.2 : leverage === 5 ? 0.4 : leverage === 10 ? 0.6 : leverage === 15 ? 0.8 : 1) * 100}%` }} 
                />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '9px', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
                <span>1x</span>
                <span>5x</span>
                <span>10x</span>
                <span>20x</span>
              </div>
            </div>

            {/* Order estimates box */}
            <div style={{ 
              background: 'var(--bg-secondary)', 
              border: '1px solid var(--border-light)', 
              borderRadius: 'var(--radius-sm)',
              padding: '12px',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
              fontSize: '11px',
              fontFamily: 'var(--font-mono)',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Required Margin:</span>
                <span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>
                  ${((parseFloat(sizeInput) || 0) / leverage).toFixed(2)}
                </span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Est. Slippage:</span>
                <span style={{ color: 'var(--green)' }}>&lt; 0.05%</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Brokerage Fee:</span>
                <span>$0.00</span>
              </div>
            </div>

            {/* Submit button */}
            <button 
              type="submit" 
              className="btn"
              style={{
                width: '100%',
                height: '42px',
                background: side === 'LONG' ? 'var(--green)' : 'var(--red)',
                color: 'white',
                marginTop: 'auto',
                fontSize: '11px',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = side === 'LONG' ? 'var(--green-hover)' : 'var(--red-hover)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = side === 'LONG' ? 'var(--green)' : 'var(--red)';
              }}
            >
              Submit {side === 'LONG' ? 'Buy / Long' : 'Sell / Short'} Order
            </button>
          </form>
          
          <div style={{ padding: '0 16px 16px', display: 'flex', gap: '8px', alignItems: 'flex-start', fontSize: '10px', color: 'var(--text-muted)', lineHeight: '1.4' }}>
            <ShieldAlert size={16} style={{ flexShrink: 0, color: 'var(--yellow)', marginTop: '2px' }} />
            <span>
              Contracts are synthetic perpetual derivatives. Risk of liquidation exists if price moves against position size by more than {Number((100 / leverage).toFixed(1))}% from entry.
            </span>
          </div>
        </div>

      </div>
    </div>
  );
};
