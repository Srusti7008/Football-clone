import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import CompetitionsDropdown from './components/CompetitionsDropdown';
import DateSlider from './components/DateSlider';
import MatchFilters from './components/MatchFilters';
import MatchList from './components/MatchList';
import Footer from './components/Footer';

// Seed date matching the screenshots and current local time: June 7, 2026
const BASE_DATE = new Date('2026-06-07T00:00:00');

// Generate 11 dates: 3 days before BASE_DATE, today, and 7 days after
const generateDates = () => {
  const dates = [];
  for (let i = -3; i <= 7; i++) {
    const d = new Date(BASE_DATE);
    d.setDate(BASE_DATE.getDate() + i);
    
    dates.push({
      date: d,
      isToday: i === 0,
      isYesterday: i === -1,
      isTomorrow: i === 1,
    });
  }
  return dates;
};

// Mock Matches Database
const MOCK_MATCHES = [
  // --- JUNE 5, 2026 ---
  {
    id: 'm1',
    date: new Date('2026-06-05T00:00:00'),
    league: 'International Friendlies',
    team1: 'Spain',
    team2: 'Iraq',
    score1: 1,
    score2: 1,
    status: 'Full time',
    time: 'Today',
    isLive: false,
    hasStream: true,
  },
  {
    id: 'm2',
    date: new Date('2026-06-05T00:00:00'),
    league: 'International Friendlies',
    team1: 'France',
    team2: 'Côte d\'Ivoire',
    score1: 1,
    score2: 2,
    status: 'Full time',
    time: 'Today',
    isLive: false,
    hasStream: false,
  },
  {
    id: 'm3',
    date: new Date('2026-06-05T00:00:00'),
    league: 'International Friendlies',
    team1: 'Czechia',
    team2: 'Guatemala',
    score1: 3,
    score2: 1,
    status: 'Full time',
    time: 'Today',
    isLive: false,
    hasStream: true,
  },

  // --- JUNE 7, 2026 ---
  // International Friendlies
  {
    id: 'm4',
    date: new Date('2026-06-07T00:00:00'),
    league: 'International Friendlies',
    team1: 'United States',
    team2: 'Switzerland',
    score1: 1,
    score2: 1,
    status: 'Full time',
    time: 'Today',
    isLive: false,
    hasStream: true,
  },
  {
    id: 'm5',
    date: new Date('2026-06-07T00:00:00'),
    league: 'International Friendlies',
    team1: 'Panama',
    team2: 'Switzerland', // wait, let's make it Canada or similar
    team2: 'Georgia Women',
    score1: 2,
    score2: 1,
    status: 'Full time',
    time: 'Today',
    isLive: false,
    hasStream: false,
  },
  // Women's World Cup UEFA Qualifiers
  {
    id: 'w1',
    date: new Date('2026-06-07T00:00:00'),
    league: 'Women\'s World Cup UEFA Qualifiers',
    matchday: 'Matchday 5',
    team1: 'Georgia Women',
    team2: 'Faroe Islands Women',
    score1: null,
    score2: null,
    status: '19:00',
    time: '19:00',
    isLive: false,
    hasStream: true,
  },
  {
    id: 'w2',
    date: new Date('2026-06-07T00:00:00'),
    league: 'Women\'s World Cup UEFA Qualifiers',
    matchday: 'Matchday 5',
    team1: 'Azerbaijan Women',
    team2: 'Hungary Women',
    score1: null,
    score2: null,
    status: '19:30',
    time: '19:30',
    isLive: false,
    hasStream: false,
  },
  {
    id: 'w3',
    date: new Date('2026-06-07T00:00:00'),
    league: 'Women\'s World Cup UEFA Qualifiers',
    matchday: 'Matchday 5',
    team1: 'Slovakia Women',
    team2: 'Finland Women',
    score1: null,
    score2: null,
    status: '19:30',
    time: '19:30',
    isLive: false,
    hasStream: true,
  },
  {
    id: 'w4',
    date: new Date('2026-06-07T00:00:00'),
    league: 'Women\'s World Cup UEFA Qualifiers',
    matchday: 'Matchday 5',
    team1: 'Armenia Women',
    team2: 'Kazakhstan Women',
    score1: null,
    score2: null,
    status: '19:30',
    time: '19:30',
    isLive: false,
    hasStream: false,
  },
  {
    id: 'w5',
    date: new Date('2026-06-07T00:00:00'),
    league: 'Women\'s World Cup UEFA Qualifiers',
    matchday: 'Matchday 5',
    team1: 'Bosnia-Herzegovina Women',
    team2: 'Lithuania Women',
    score1: null,
    score2: null,
    status: '20:30',
    time: '20:30',
    isLive: false,
    hasStream: true,
  },
  {
    id: 'w6',
    date: new Date('2026-06-07T00:00:00'),
    league: 'Women\'s World Cup UEFA Qualifiers',
    matchday: 'Matchday 5',
    team1: 'Bulgaria Women',
    team2: 'Gibraltar Women',
    score1: null,
    score2: null,
    status: '20:30',
    time: '20:30',
    isLive: false,
    hasStream: false,
  },
  {
    id: 'w7',
    date: new Date('2026-06-07T00:00:00'),
    league: 'Women\'s World Cup UEFA Qualifiers',
    matchday: 'Matchday 5',
    team1: 'Moldova Women',
    team2: 'Romania Women',
    score1: null,
    score2: null,
    status: '20:30',
    time: '20:30',
    isLive: false,
    hasStream: true,
  },
  {
    id: 'w8',
    date: new Date('2026-06-07T00:00:00'),
    league: 'Women\'s World Cup UEFA Qualifiers',
    matchday: 'Matchday 5',
    team1: 'Czechia Women',
    team2: 'Albania Women',
    score1: null,
    score2: null,
    status: '21:00',
    time: '21:00',
    isLive: false,
    hasStream: true,
  },
  {
    id: 'w9',
    date: new Date('2026-06-07T00:00:00'),
    league: 'Women\'s World Cup UEFA Qualifiers',
    matchday: 'Matchday 5',
    team1: 'Austria Women',
    team2: 'Slovenia Women',
    score1: null,
    score2: null,
    status: '21:30',
    time: '21:30',
    isLive: false,
    hasStream: false,
  },
  {
    id: 'w10',
    date: new Date('2026-06-07T00:00:00'),
    league: 'Women\'s World Cup UEFA Qualifiers',
    matchday: 'Matchday 5',
    team1: 'Scotland Women',
    team2: 'Ukraine Women',
    score1: null,
    score2: null,
    status: '21:45',
    time: '21:45',
    isLive: false,
    hasStream: true,
  },
  {
    id: 'w11',
    date: new Date('2026-06-07T00:00:00'),
    league: 'Women\'s World Cup UEFA Qualifiers',
    matchday: 'Matchday 5',
    team1: 'Montenegro Women',
    team2: 'Scotland Women',
    score1: null,
    score2: null,
    status: '22:00',
    time: '22:00',
    isLive: false,
    hasStream: false,
  },

  // Live Matches (to demonstrate "Live Now" filter on June 7)
  {
    id: 'live1',
    date: new Date('2026-06-07T00:00:00'),
    league: 'International Friendlies',
    team1: 'Switzerland',
    team2: 'Finland Women',
    score1: 2,
    score2: 1,
    status: 'Second Half',
    time: '78\'',
    isLive: true,
    hasStream: true,
  },
  {
    id: 'live2',
    date: new Date('2026-06-07T00:00:00'),
    league: 'Premier League',
    team1: 'Ukraine Women',
    team2: 'Czechia Women',
    score1: 0,
    score2: 0,
    status: 'First Half',
    time: '12\'',
    isLive: true,
    hasStream: true,
  },

  // --- JUNE 8, 2026 ---
  {
    id: 'm6',
    date: new Date('2026-06-08T00:00:00'),
    league: 'International Friendlies',
    team1: 'Ukraine Women',
    team2: 'Switzerland',
    score1: null,
    score2: null,
    status: 'Tomorrow',
    time: '20:00',
    isLive: false,
    hasStream: true,
  },
  {
    id: 'm7',
    date: new Date('2026-06-08T00:00:00'),
    league: 'International Friendlies',
    team1: 'Switzerland',
    team2: 'Finland Women',
    score1: null,
    score2: null,
    status: 'Tomorrow',
    time: '20:45',
    isLive: false,
    hasStream: false,
  },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('matches');
  const [selectedDate, setSelectedDate] = useState(BASE_DATE);
  const [activeFilter, setActiveFilter] = useState('all'); // all, watch, live
  const [isCompetitionsOpen, setIsCompetitionsOpen] = useState(false);
  const [selectedLeagueFilter, setSelectedLeagueFilter] = useState('All');
  
  const dates = generateDates();

  const toggleCompetitions = () => {
    setIsCompetitionsOpen(!isCompetitionsOpen);
  };

  const handleSelectCompetition = (leagueName) => {
    setSelectedLeagueFilter(leagueName);
    setIsCompetitionsOpen(false);
    setActiveTab('matches'); // switch to matches view to show results
  };

  // Filter matches based on selected date, categories and league selection
  const filteredMatches = MOCK_MATCHES.filter((match) => {
    // 1. Date Match Check
    const matchDate = match.date;
    const sameDate = 
      matchDate.getDate() === selectedDate.getDate() &&
      matchDate.getMonth() === selectedDate.getMonth() &&
      matchDate.getFullYear() === selectedDate.getFullYear();
    
    if (!sameDate) return false;

    // 2. League Filter Check
    if (selectedLeagueFilter !== 'All') {
      if (selectedLeagueFilter === 'Premier League' && match.league !== 'Premier League') return false;
      if (selectedLeagueFilter === 'International Friendlies' && match.league !== 'International Friendlies') return false;
      if (selectedLeagueFilter === 'Women\'s World Cup UEFA Qualifiers' && match.league !== 'Women\'s World Cup UEFA Qualifiers') return false;
      
      // If none of those matches, filter out unless it fits the league directly
      if (selectedLeagueFilter !== 'All' && !match.league.toLowerCase().includes(selectedLeagueFilter.toLowerCase())) {
        return false;
      }
    }

    // 3. Category Filter Check (ALL / WATCH / LIVE NOW)
    if (activeFilter === 'watch' && !match.hasStream) return false;
    if (activeFilter === 'live' && !match.isLive) return false;

    return true;
  });

  // Calculate dynamic header label for the list based on state
  const getDateLabel = () => {
    const matchDateObj = dates.find(d => 
      d.date.getDate() === selectedDate.getDate() &&
      d.date.getMonth() === selectedDate.getMonth()
    );

    if (matchDateObj) {
      const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
      const months = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
      ];
      
      let relativeDay = '';
      if (matchDateObj.isToday) relativeDay = 'Today\'s Matches';
      else if (matchDateObj.isYesterday) relativeDay = 'Yesterday\'s Matches';
      else if (matchDateObj.isTomorrow) relativeDay = 'Tomorrow\'s Matches';
      else relativeDay = 'Scheduled Matches';

      const weekday = days[selectedDate.getDay()];
      const dayNum = selectedDate.getDate();
      const month = months[selectedDate.getMonth()];
      const year = selectedDate.getFullYear();

      return {
        title: relativeDay,
        subtitle: `${weekday}, ${dayNum} ${month} ${year}`
      };
    }

    return { title: 'Today\'s Matches', subtitle: '' };
  };

  const { title, subtitle } = getDateLabel();

  // If a league filter is active, add a helpful title
  const displayedTitle = selectedLeagueFilter !== 'All' ? `${selectedLeagueFilter} Matches` : title;

  return (
    <div className="app-container">
      {/* Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab);
          setIsCompetitionsOpen(false);
        }}
        toggleCompetitions={toggleCompetitions}
        isCompetitionsOpen={isCompetitionsOpen}
      />

      {/* Slide down Dropdown */}
      <CompetitionsDropdown
        isOpen={isCompetitionsOpen}
        onSelectCompetition={handleSelectCompetition}
      />

      {/* Main Body */}
      <main className="main-content">
        {activeTab === 'matches' && (
          <>
            {/* Date bar and Category filter row */}
            <div className="of-date-and-filter-row">
              <DateSlider
                selectedDate={selectedDate}
                onSelectDate={(date) => {
                  setSelectedDate(date);
                  setSelectedLeagueFilter('All'); // reset league filter when changing date
                }}
                dates={dates}
              />

              <MatchFilters
                activeFilter={activeFilter}
                setActiveFilter={setActiveFilter}
              />
            </div>

            {/* Selected league filter notification badge */}
            {selectedLeagueFilter !== 'All' && (
              <div 
                style={{ 
                  display: 'inline-flex', 
                  alignItems: 'center', 
                  gap: '8px', 
                  backgroundColor: 'var(--bg-tertiary)', 
                  border: '1.5px solid var(--border-color)', 
                  padding: '8px 16px', 
                  borderRadius: '20px', 
                  marginBottom: '24px',
                  fontSize: '13px',
                  fontWeight: '600'
                }}
              >
                <span>League: {selectedLeagueFilter}</span>
                <span 
                  onClick={() => setSelectedLeagueFilter('All')} 
                  style={{ 
                    cursor: 'pointer', 
                    color: 'var(--accent-color)', 
                    fontWeight: '800',
                    padding: '0 4px',
                    marginLeft: '4px'
                  }}
                  title="Clear Filter"
                >
                  ✕
                </span>
              </div>
            )}

            {/* Matches list container */}
            <MatchList
              matches={filteredMatches}
              selectedDate={selectedDate}
              dateLabel={subtitle}
            />
          </>
        )}

        {activeTab === 'teams' && (
          <div style={{ textAlign: 'center', padding: '100px 24px', color: 'var(--text-secondary)' }}>
            <h2>Teams Directory</h2>
            <p style={{ marginTop: '12px' }}>Explore popular clubs and national teams. Under development.</p>
          </div>
        )}

        {activeTab === 'bets' && (
          <div style={{ textAlign: 'center', padding: '100px 24px', color: 'var(--text-secondary)' }}>
            <h2>Odds & Betting</h2>
            <p style={{ marginTop: '12px' }}>Compare betting odds, trends, and statistics. Under development.</p>
          </div>
        )}

        {activeTab === 'tv' && (
          <div style={{ textAlign: 'center', padding: '100px 24px', color: 'var(--text-secondary)' }}>
            <h2>OneFootball TV</h2>
            <p style={{ marginTop: '12px' }}>Watch highlights, live streams, and documentaries. Under development.</p>
          </div>
        )}
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
