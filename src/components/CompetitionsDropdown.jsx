import React from 'react';

// Mini SVG icons for competitions to make it look premium
const CompetitionBadge = ({ name, color }) => (
  <div className="of-comp-icon" style={{ borderColor: color }}>
    <svg viewBox="0 0 24 24" width="100%" height="100%">
      <circle cx="12" cy="12" r="10" fill={color || '#2d2d2d'} />
      <text x="12" y="15.5" fill="#ffffff" fontSize="10" fontWeight="bold" textAnchor="middle">
        {name.substring(0, 2).toUpperCase()}
      </text>
    </svg>
  </div>
);

export default function CompetitionsDropdown({ isOpen, onSelectCompetition }) {
  const popularCompetitions = [
    { name: 'Premier League', color: '#3d195a' },
    { name: 'Serie A', color: '#002f6c' },
    { name: 'CONMEBOL World Cup Qualifiers', displayName: 'CONMEBOL World C...', color: '#ffd700' },
    { name: 'CONMEBOL Sudamericana', displayName: 'CONMEBOL Sudame...', color: '#00875a' },
    { name: 'LaLiga', color: '#ee242c' },
    { name: 'CONMEBOL Libertadores', displayName: 'CONMEBOL Liberta...', color: '#1a1a1a' },
    { name: 'UEFA Europa League', color: '#f68b1f' },
    { name: 'CONCACAF Gold Cup', color: '#005ea6' },
    { name: 'Bundesliga', color: '#df0000' },
    { name: 'Ligue 1', color: '#dae025' },
    { name: 'Liga BBVA MX Clausura', displayName: 'Liga BBVA MX Claus...', color: '#0d6b38' },
    { name: 'EFL Championship', color: '#004b87' },
    { name: 'UEFA Champions League', displayName: 'UEFA Champions Le...', color: '#0a1a3a' },
    { name: 'Liga Profesional Argentina', displayName: 'Liga Profesional Arg...', color: '#75aadb' },
    { name: 'Liga Portugal', color: '#006633' },
  ];

  return (
    <div className={`of-competitions-panel ${isOpen ? 'open' : ''}`}>
      <div className="of-competitions-panel-inner">
        {/* Popular Competitions Grid */}
        <div className="of-dropdown-col popular">
          <span className="of-dropdown-title">Popular competitions</span>
          <div className="of-popular-grid">
            {popularCompetitions.map((comp, index) => (
              <div
                key={index}
                className="of-comp-item"
                onClick={() => onSelectCompetition(comp.name)}
              >
                <CompetitionBadge name={comp.name} color={comp.color} />
                <span>{comp.displayName || comp.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Directory Column */}
        <div className="of-dropdown-col directory">
          <span className="of-dropdown-title">Directory</span>
          <div className="of-directory-list">
            <span className="of-directory-link" onClick={() => onSelectCompetition('All')}>
              All competitions
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
