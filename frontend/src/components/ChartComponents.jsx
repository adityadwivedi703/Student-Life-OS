import React from 'react';

// 3D Pie Chart Component for Social Media Impact
export const SocialMediaChart = () => {
  return (
    <div className="chart-container" style={{ textAlign: 'center' }}>
      <h3 className="h3" style={{ marginBottom: '24px' }}>Impact of Social Media on Student Focus</h3>
      <svg width="300" height="300" viewBox="0 0 300 300" style={{ margin: '0 auto', display: 'block' }}>
        {/* 3D Shadow effect */}
        <ellipse cx="150" cy="160" rx="120" ry="30" fill="rgba(0,0,0,0.3)" />
        
        {/* Frequently Distracted - 48% (Red) */}
        <path
          d="M 150 150 L 150 30 A 120 120 0 0 1 245 195 Z"
          fill="#ef4444"
          stroke="var(--bg-primary)"
          strokeWidth="2"
        />
        
        {/* Sometimes Distracted - 37% (Orange) */}
        <path
          d="M 150 150 L 245 195 A 120 120 0 0 1 65 220 Z"
          fill="#f97316"
          stroke="var(--bg-primary)"
          strokeWidth="2"
        />
        
        {/* Rarely Distracted - 15% (Green) */}
        <path
          d="M 150 150 L 65 220 A 120 120 0 0 1 150 30 Z"
          fill="var(--accent-primary)"
          stroke="var(--bg-primary)"
          strokeWidth="2"
        />
        
        {/* Center circle for 3D effect */}
        <circle cx="150" cy="150" r="50" fill="var(--bg-secondary)" />
      </svg>
      
      <div style={{ marginTop: '24px', display: 'flex', justifyContent: 'center', gap: '24px', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ width: '16px', height: '16px', background: '#ef4444', borderRadius: '4px' }}></div>
          <span className="body-sm">Frequently Distracted (48%)</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ width: '16px', height: '16px', background: '#f97316', borderRadius: '4px' }}></div>
          <span className="body-sm">Sometimes Distracted (37%)</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ width: '16px', height: '16px', background: 'var(--accent-primary)', borderRadius: '4px' }}></div>
          <span className="body-sm">Rarely Distracted (15%)</span>
        </div>
      </div>
    </div>
  );
};

// Bar Chart for Procrastination & Stress
export const ProcrastinationChart = () => {
  const data = [
    { label: 'Low Procrastination', stress: 25, color: 'var(--accent-primary)' },
    { label: 'Moderate Procrastination', stress: 58, color: '#f97316' },
    { label: 'High Procrastination', stress: 82, color: '#ef4444' },
  ];
  
  return (
    <div className="chart-container" style={{ textAlign: 'center' }}>
      <h3 className="h3" style={{ marginBottom: '24px' }}>Procrastination and Academic Stress</h3>
      <svg width="350" height="300" viewBox="0 0 350 300" style={{ margin: '0 auto', display: 'block' }}>
        {/* Y-axis */}
        <line x1="50" y1="30" x2="50" y2="230" stroke="var(--border-primary)" strokeWidth="2" />
        {/* X-axis */}
        <line x1="50" y1="230" x2="330" y2="230" stroke="var(--border-primary)" strokeWidth="2" />
        
        {/* Y-axis labels */}
        <text x="35" y="35" fill="var(--text-muted)" fontSize="12" textAnchor="end">100%</text>
        <text x="35" y="135" fill="var(--text-muted)" fontSize="12" textAnchor="end">50%</text>
        <text x="35" y="235" fill="var(--text-muted)" fontSize="12" textAnchor="end">0%</text>
        
        {/* Bars */}
        {data.map((item, index) => {
          const barHeight = (item.stress / 100) * 200;
          const x = 80 + index * 90;
          return (
            <g key={index}>
              {/* 3D shadow */}
              <rect
                x={x + 5}
                y={230 - barHeight + 5}
                width="60"
                height={barHeight}
                fill="rgba(0,0,0,0.3)"
                rx="4"
              />
              {/* Main bar */}
              <rect
                x={x}
                y={230 - barHeight}
                width="60"
                height={barHeight}
                fill={item.color}
                rx="4"
              />
              {/* Percentage label */}
              <text
                x={x + 30}
                y={230 - barHeight - 10}
                fill="var(--text-primary)"
                fontSize="14"
                fontWeight="600"
                textAnchor="middle"
              >
                {item.stress}%
              </text>
            </g>
          );
        })}
      </svg>
      
      <div style={{ marginTop: '16px', display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
        {data.map((item, index) => (
          <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: '16px', height: '16px', background: item.color, borderRadius: '4px' }}></div>
            <span className="body-sm">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// 3D Pie Chart for Digital Distraction Levels
export const DistractionLevelsChart = () => {
  return (
    <div className="chart-container" style={{ textAlign: 'center' }}>
      <h3 className="h3" style={{ marginBottom: '24px' }}>Digital Distraction During Study Time</h3>
      <svg width="300" height="300" viewBox="0 0 300 300" style={{ margin: '0 auto', display: 'block' }}>
        {/* 3D Shadow effect */}
        <ellipse cx="150" cy="160" rx="120" ry="30" fill="rgba(0,0,0,0.3)" />
        
        {/* Frequently Distracted - 52% (Red) */}
        <path
          d="M 150 150 L 150 30 A 120 120 0 0 1 260 175 Z"
          fill="#ef4444"
          stroke="var(--bg-primary)"
          strokeWidth="2"
        />
        
        {/* Sometimes Distracted - 33% (Yellow) */}
        <path
          d="M 150 150 L 260 175 A 120 120 0 0 1 80 235 Z"
          fill="#eab308"
          stroke="var(--bg-primary)"
          strokeWidth="2"
        />
        
        {/* Rarely Distracted - 15% (Green) */}
        <path
          d="M 150 150 L 80 235 A 120 120 0 0 1 150 30 Z"
          fill="var(--accent-primary)"
          stroke="var(--bg-primary)"
          strokeWidth="2"
        />
        
        {/* Center circle for 3D effect */}
        <circle cx="150" cy="150" r="50" fill="var(--bg-secondary)" />
      </svg>
      
      <div style={{ marginTop: '24px', display: 'flex', justifyContent: 'center', gap: '24px', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ width: '16px', height: '16px', background: '#ef4444', borderRadius: '4px' }}></div>
          <span className="body-sm">Frequently Distracted (52%)</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ width: '16px', height: '16px', background: '#eab308', borderRadius: '4px' }}></div>
          <span className="body-sm">Sometimes Distracted (33%)</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ width: '16px', height: '16px', background: 'var(--accent-primary)', borderRadius: '4px' }}></div>
          <span className="body-sm">Rarely Distracted (15%)</span>
        </div>
      </div>
    </div>
  );
};