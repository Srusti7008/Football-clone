import React from 'react';
import { getFlagIcon } from '../utils/flags';

export default function MatchCard({ match }) {
  const { team1, team2, score1, score2, status, time, isLive } = match;

  return (
    <div className="of-match-card">
      {/* Teams and Scores */}
      <div className="of-match-teams">
        {/* Team 1 */}
        <div className="of-team-row">
          <div className="of-team-left">
            <div className="of-team-flag">
              {getFlagIcon(team1)}
            </div>
            <span className="of-team-name">{team1}</span>
          </div>
          {score1 !== null && <span className="of-team-score">{score1}</span>}
        </div>

        {/* Team 2 */}
        <div className="of-team-row">
          <div className="of-team-left">
            <div className="of-team-flag">
              {getFlagIcon(team2)}
            </div>
            <span className="of-team-name">{team2}</span>
          </div>
          {score2 !== null && <span className="of-team-score">{score2}</span>}
        </div>
      </div>

      {/* Match Status Column */}
      <div className="of-match-status-col">
        {isLive ? (
          <div className="of-match-status-live">
            <span className="of-live-indicator-dot"></span>
            <span className="of-match-status-time">{time || 'LIVE'}</span>
          </div>
        ) : (
          <span className="of-match-status-time">{time}</span>
        )}
        <span className="of-match-status-label">{status}</span>
      </div>
    </div>
  );
}
