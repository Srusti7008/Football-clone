import React from 'react';

export default function MatchFilters({ activeFilter, setActiveFilter }) {
  return (
    <div className="of-filters-container">
      <span className="of-filters-label">Filter by match type</span>
      <div className="of-filters-row">
        {/* ALL Filter */}
        <button
          className={`of-filter-btn ${activeFilter === 'all' ? 'active' : ''}`}
          onClick={() => setActiveFilter('all')}
        >
          All
        </button>

        {/* WATCH Filter */}
        <button
          className={`of-filter-btn ${activeFilter === 'watch' ? 'active' : ''}`}
          onClick={() => setActiveFilter('watch')}
        >
          {/* Play/Triangle Icon */}
          <svg
            width="8"
            height="10"
            viewBox="0 0 8 10"
            fill="currentColor"
            style={{ color: '#d3007c' }} // Magenta-like pink as in screenshots
          >
            <polygon points="0,0 8,5 0,10" />
          </svg>
          Watch
        </button>

        {/* LIVE NOW Filter */}
        <button
          className={`of-filter-btn ${activeFilter === 'live' ? 'active' : ''}`}
          onClick={() => setActiveFilter('live')}
        >
          <span className="of-live-indicator-dot"></span>
          Live Now
        </button>
      </div>
    </div>
  );
}
