// import React from 'react';
import React, { useState } from "react";

export default function Header({
  activeTab,
  setActiveTab,
  toggleCompetitions,
  isCompetitionsOpen,
}) {
  const navItems = [
    { id: "matches", label: "Matches" },
    { id: "teams", label: "Teams" },
    { id: "competitions", label: "Competitions" },
    { id: "bets", label: "Bets" },
    { id: "tv", label: "TV", isTv: true },
  ];

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleTabClick = (item) => {
    if (item.id === "competitions") {
      toggleCompetitions();
    } else {
      setActiveTab(item.id);
    }
  };

  return (
    <header className="of-header">
      <div className="of-header-inner">
        <div className="of-header-left">
          <button
            className="of-mobile-menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            ☰
          </button>
          {/* Logo */}
          <div
            className="of-logo-container"
            onClick={() => setActiveTab("matches")}
          >
            <svg
              className="of-logo-symbol"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Path representing the '1.' or symbol in the screenshots */}
              <path
                d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-4 6h-2v2h2v2h-2v2h-2v-2H9v-2h2V9H9V7h6v2z"
                fill="#c1ff00"
              />
            </svg>
            <span className="of-logo-text">OneFootball</span>
          </div>

          {/* Navigation Menu */}
          <nav>
            <ul className="of-nav-menu">
              {navItems.map((item) => {
                const isActive =
                  (item.id === "competitions" && isCompetitionsOpen) ||
                  (item.id !== "competitions" && activeTab === item.id);
                if (item.isTv) {
                  return (
                    <li key={item.id}>
                      <a
                        href="#tv"
                        className={`of-nav-item of-nav-item-tv ${isActive ? "active" : ""}`}
                        onClick={(e) => {
                          e.preventDefault();
                          handleTabClick(item);
                        }}
                      >
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                        >
                          <path d="M21 3H3c-1.11 0-2 .89-2 2v12c0 1.1.89 2 2 2h5v2h8v-2h5c1.1 0 1.99-.9 1.99-2L23 5c0-1.11-.9-2-2-2zm0 14H3V5h18v12z" />
                        </svg>
                        <span>{item.label}</span>
                      </a>
                    </li>
                  );
                }
                return (
                  <li key={item.id}>
                    <span
                      className={`of-nav-item ${isActive ? "active" : ""}`}
                      onClick={() => handleTabClick(item)}
                    >
                      {item.label}
                    </span>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        {/* Right Action Items */}
        <div className="of-header-right">
          {/* Search Icon */}
          <button className="of-header-icon-btn" aria-label="Search">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </button>

          {/* Settings Icon */}
          <button className="of-header-icon-btn" aria-label="Settings">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="3"></circle>
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
            </svg>
          </button>

          {/* Auth buttons */}
          <button className="of-btn-signin">Sign In</button>
          <button className="of-btn-join">Join</button>
        </div>
      </div>
      {mobileMenuOpen && (
        <div className="of-mobile-menu">
          {navItems.map((item) => (
            <div
              key={item.id}
              className="of-mobile-menu-item"
              onClick={() => {
                handleTabClick(item);
                setMobileMenuOpen(false);
              }}
            >
              {item.label}
            </div>
          ))}
        </div>
      )}
    </header>
  );
}
