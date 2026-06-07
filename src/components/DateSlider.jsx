import React, { useRef } from 'react';

export default function DateSlider({ selectedDate, onSelectDate, dates }) {
  const sliderRef = useRef(null);

  const scroll = (direction) => {
    if (sliderRef.current) {
      const scrollAmount = 240;
      sliderRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  // Helper to format the label for each date
  const getDateLabel = (dateObj) => {
    if (dateObj.isToday) return 'Today';
    if (dateObj.isYesterday) return 'Yesterday';
    if (dateObj.isTomorrow) return 'Tomorrow';
    
    // Otherwise return format "08 Mon"
    const day = String(dateObj.date.getDate()).padStart(2, '0');
    const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const dayName = daysOfWeek[dateObj.date.getDay()];
    return `${day} ${dayName}`;
  };

  // Get calendar month text based on selected date
  const getSelectedMonthName = () => {
    const months = [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'
    ];
    return months[selectedDate.getMonth()];
  };

  return (
    <div className="of-date-slider-container">
      {/* Calendar Month Label */}
      <span className="of-calendar-month-label">
        Calendar month: {getSelectedMonthName()}
      </span>

      {/* Left Arrow */}
      <button 
        className="of-slider-arrow" 
        onClick={() => scroll('left')}
        aria-label="Scroll Left"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="15 18 9 12 15 6"></polyline>
        </svg>
      </button>

      {/* Dates Horizontal list */}
      <div className="of-date-slider" ref={sliderRef}>
        {dates.map((dateItem, idx) => {
          const isDateActive = 
            dateItem.date.getDate() === selectedDate.getDate() &&
            dateItem.date.getMonth() === selectedDate.getMonth() &&
            dateItem.date.getFullYear() === selectedDate.getFullYear();

          return (
            <button
              key={idx}
              className={`of-date-btn ${isDateActive ? 'active' : ''}`}
              onClick={() => onSelectDate(dateItem.date)}
            >
              {getDateLabel(dateItem)}
            </button>
          );
        })}
      </div>

      {/* Right Arrow */}
      <button 
        className="of-slider-arrow" 
        onClick={() => scroll('right')}
        aria-label="Scroll Right"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="9 18 15 12 9 6"></polyline>
        </svg>
      </button>
    </div>
  );
}
