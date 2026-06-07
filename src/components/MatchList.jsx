import React, { useEffect, useState } from 'react';
import MatchCard from './MatchCard';

// Reusable SVG league icons
const LeagueIcon = ({ leagueName }) => {
  const isWomen = leagueName.toLowerCase().includes('women');
  
  if (isWomen) {
    return (
      <div className="of-league-logo" style={{ background: 'linear-gradient(135deg, #a03cff, #4c1187)' }}>
        <svg viewBox="0 0 24 24" width="16" height="16" fill="#ffffff">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
        </svg>
      </div>
    );
  }

  return (
    <div className="of-league-logo" style={{ background: 'linear-gradient(135deg, #111111, #222222)' }}>
      <svg viewBox="0 0 24 24" width="16" height="16" fill="#c1ff00">
        <path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm1 16h-2v-6h2v6zm0-8h-2V6h2v4z" />
      </svg>
    </div>
  );
};

export default function MatchList({ matches, selectedDate, dateLabel }) {
  const [showScrollBtn, setShowScrollBtn] = useState(false);

  // Monitor scroll height to toggle the visibility of the "Back to top" button
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollBtn(true);
      } else {
        setShowScrollBtn(false);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  // Group matches by competition/league
  const groupedMatches = matches.reduce((groups, match) => {
    const league = match.league || 'Other Matches';
    if (!groups[league]) {
      groups[league] = [];
    }
    groups[league].push(match);
    return groups;
  }, {});

  const leagueNames = Object.keys(groupedMatches);

  // Format title date string
  const formatHeaderDate = (date) => {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const months = [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'
    ];
    return `${days[date.getDay()]}, ${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
  };

  return (
    <div>
      {/* Title Header */}
      <div className="of-section-header">
        <h2 className="of-section-title">Today's Matches</h2>
        <span className="of-section-subtitle">
          {dateLabel || formatHeaderDate(selectedDate)}
        </span>
      </div>

      {/* Leagues and Match Cards */}
      {leagueNames.length > 0 ? (
        leagueNames.map((league) => (
          <div key={league} className="of-league-group">
            {/* League Header */}
            <div className="of-league-header">
              <LeagueIcon leagueName={league} />
              <div className="of-league-info">
                <span className="of-league-name">{league}</span>
                {groupedMatches[league][0].matchday && (
                  <span className="of-league-detail">
                    {groupedMatches[league][0].matchday}
                  </span>
                )}
              </div>
            </div>

            {/* Match Card Grid */}
            <div className="of-matches-grid">
              {groupedMatches[league].map((match) => (
                <MatchCard key={match.id} match={match} />
              ))}
            </div>
          </div>
        ))
      ) : (
        /* Empty State */
        <div className="of-no-matches">
          <div className="of-no-matches-icon">⚽</div>
          <span className="of-no-matches-text">No matches scheduled for this selection</span>
        </div>
      )}

      {/* Floating Back to Top Button */}
      <button 
        className={`of-back-to-top ${showScrollBtn ? 'visible' : ''}`}
        onClick={scrollToTop}
      >
        <span>Back to top</span>
        <svg
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="18 15 12 9 6 15"></polyline>
        </svg>
      </button>
    </div>
  );
}
