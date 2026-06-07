import React from 'react';

// Reusable circular flag components
export const FlagUSA = () => (
  <svg viewBox="0 0 100 100" width="100%" height="100%">
    <clipPath id="circleView">
      <circle cx="50" cy="50" r="50" />
    </clipPath>
    <g clipPath="url(#circleView)">
      <rect width="100" height="100" fill="#3c3b6e" />
      {/* 13 Stripes */}
      <rect y="0" width="100" height="7.7" fill="#b22234" />
      <rect y="7.7" width="100" height="7.7" fill="#ffffff" />
      <rect y="15.4" width="100" height="7.7" fill="#b22234" />
      <rect y="23.1" width="100" height="7.7" fill="#ffffff" />
      <rect y="30.8" width="100" height="7.7" fill="#b22234" />
      <rect y="38.5" width="100" height="7.7" fill="#ffffff" />
      <rect y="46.2" width="100" height="7.7" fill="#b22234" />
      <rect y="53.9" width="100" height="7.7" fill="#ffffff" />
      <rect y="61.6" width="100" height="7.7" fill="#b22234" />
      <rect y="69.3" width="100" height="7.7" fill="#ffffff" />
      <rect y="77" width="100" height="7.7" fill="#b22234" />
      <rect y="84.7" width="100" height="7.7" fill="#ffffff" />
      <rect y="92.4" width="100" height="7.7" fill="#b22234" />
      {/* Blue Canton */}
      <rect width="50" height="53.9" fill="#3c3b6e" />
      {/* Star Grid - Simplified representation for aesthetics */}
      <circle cx="10" cy="11" r="2.5" fill="#ffffff" />
      <circle cx="25" cy="11" r="2.5" fill="#ffffff" />
      <circle cx="40" cy="11" r="2.5" fill="#ffffff" />
      <circle cx="17" cy="22" r="2.5" fill="#ffffff" />
      <circle cx="33" cy="22" r="2.5" fill="#ffffff" />
      <circle cx="10" cy="33" r="2.5" fill="#ffffff" />
      <circle cx="25" cy="33" r="2.5" fill="#ffffff" />
      <circle cx="40" cy="33" r="2.5" fill="#ffffff" />
      <circle cx="17" cy="44" r="2.5" fill="#ffffff" />
      <circle cx="33" cy="44" r="2.5" fill="#ffffff" />
    </g>
  </svg>
);

export const FlagSwitzerland = () => (
  <svg viewBox="0 0 100 100" width="100%" height="100%">
    <circle cx="50" cy="50" r="50" fill="#d52b1e" />
    {/* White Cross */}
    <rect x="42" y="20" width="16" height="60" rx="3" fill="#ffffff" />
    <rect x="20" y="42" width="60" height="16" rx="3" fill="#ffffff" />
  </svg>
);

export const FlagSpain = () => (
  <svg viewBox="0 0 100 100" width="100%" height="100%">
    <clipPath id="circleView">
      <circle cx="50" cy="50" r="50" />
    </clipPath>
    <g clipPath="url(#circleView)">
      <rect y="0" width="100" height="25" fill="#c60b1e" />
      <rect y="25" width="100" height="50" fill="#ffc400" />
      <rect y="75" width="100" height="25" fill="#c60b1e" />
      {/* Coat of arms simplified representation */}
      <circle cx="25" cy="50" r="10" fill="#c60b1e" stroke="#ffffff" strokeWidth="1.5" />
      <line x1="25" y1="40" x2="25" y2="60" stroke="#ffc400" strokeWidth="2" />
    </g>
  </svg>
);

export const FlagIraq = () => (
  <svg viewBox="0 0 100 100" width="100%" height="100%">
    <clipPath id="circleView">
      <circle cx="50" cy="50" r="50" />
    </clipPath>
    <g clipPath="url(#circleView)">
      <rect y="0" width="100" height="33.3" fill="#da121a" />
      <rect y="33.3" width="100" height="33.4" fill="#ffffff" />
      <rect y="66.7" width="100" height="33.3" fill="#000000" />
      {/* Arabic text Kufic style stylized representation in green */}
      <text x="50" y="55" fill="#007a3d" fontSize="14" fontWeight="800" textAnchor="middle" fontFamily="sans-serif">الله أكبر</text>
    </g>
  </svg>
);

export const FlagFrance = () => (
  <svg viewBox="0 0 100 100" width="100%" height="100%">
    <clipPath id="circleView">
      <circle cx="50" cy="50" r="50" />
    </clipPath>
    <g clipPath="url(#circleView)">
      <rect x="0" width="33.3" height="100" fill="#00209f" />
      <rect x="33.3" width="33.4" height="100" fill="#ffffff" />
      <rect x="66.7" width="33.3" height="100" fill="#f42c3e" />
    </g>
  </svg>
);

export const FlagCotedIvoire = () => (
  <svg viewBox="0 0 100 100" width="100%" height="100%">
    <clipPath id="circleView">
      <circle cx="50" cy="50" r="50" />
    </clipPath>
    <g clipPath="url(#circleView)">
      <rect x="0" width="33.3" height="100" fill="#f77f00" />
      <rect x="33.3" width="33.4" height="100" fill="#ffffff" />
      <rect x="66.7" width="33.3" height="100" fill="#009e60" />
    </g>
  </svg>
);

export const FlagCzechia = () => (
  <svg viewBox="0 0 100 100" width="100%" height="100%">
    <clipPath id="circleView">
      <circle cx="50" cy="50" r="50" />
    </clipPath>
    <g clipPath="url(#circleView)">
      <rect y="0" width="100" height="50" fill="#ffffff" />
      <rect y="50" width="100" height="50" fill="#d7141a" />
      <polygon points="0,0 50,50 0,100" fill="#11457e" />
    </g>
  </svg>
);

export const FlagGuatemala = () => (
  <svg viewBox="0 0 100 100" width="100%" height="100%">
    <clipPath id="circleView">
      <circle cx="50" cy="50" r="50" />
    </clipPath>
    <g clipPath="url(#circleView)">
      <rect x="0" width="33.3" height="100" fill="#4997d0" />
      <rect x="33.3" width="33.4" height="100" fill="#ffffff" />
      <rect x="66.7" width="33.3" height="100" fill="#4997d0" />
      {/* Simplified coat of arms in center */}
      <circle cx="50" cy="50" r="6" fill="#007a3d" />
      <circle cx="50" cy="50" r="4" fill="#ffc400" />
    </g>
  </svg>
);

export const FlagPanama = () => (
  <svg viewBox="0 0 100 100" width="100%" height="100%">
    <clipPath id="circleView">
      <circle cx="50" cy="50" r="50" />
    </clipPath>
    <g clipPath="url(#circleView)">
      <rect x="0" y="0" width="50" height="50" fill="#ffffff" />
      <rect x="50" y="0" width="50" height="50" fill="#da121a" />
      <rect x="0" y="50" width="50" height="50" fill="#072357" />
      <rect x="50" y="50" width="50" height="50" fill="#ffffff" />
      {/* Stars */}
      <polygon points="25,12 28,21 37,21 30,26 33,35 25,29 17,35 20,26 13,21 22,21" fill="#072357" transform="scale(0.8) translate(6, 6)" />
      <polygon points="75,62 78,71 87,71 80,76 83,85 75,79 67,85 70,76 63,71 72,71" fill="#da121a" transform="scale(0.8) translate(31, 31)" />
    </g>
  </svg>
);

export const FlagGeorgia = () => (
  <svg viewBox="0 0 100 100" width="100%" height="100%">
    <clipPath id="circleView">
      <circle cx="50" cy="50" r="50" />
    </clipPath>
    <g clipPath="url(#circleView)">
      <rect width="100" height="100" fill="#ffffff" />
      {/* Large central red cross */}
      <rect x="42" y="0" width="16" height="100" fill="#ff0000" />
      <rect x="0" y="42" width="100" height="16" fill="#ff0000" />
      {/* Small crosses in quadrants */}
      <polygon points="25,20 25,30 20,25 30,25" stroke="#ff0000" strokeWidth="2" fill="none" />
      <polygon points="75,20 75,30 70,25 80,25" stroke="#ff0000" strokeWidth="2" fill="none" />
      <polygon points="25,75 25,85 20,80 30,80" stroke="#ff0000" strokeWidth="2" fill="none" />
      <polygon points="75,75 75,85 70,80 80,80" stroke="#ff0000" strokeWidth="2" fill="none" />
    </g>
  </svg>
);

export const FlagFaroeIslands = () => (
  <svg viewBox="0 0 100 100" width="100%" height="100%">
    <clipPath id="circleView">
      <circle cx="50" cy="50" r="50" />
    </clipPath>
    <g clipPath="url(#circleView)">
      <rect width="100" height="100" fill="#ffffff" />
      {/* Blue outline cross */}
      <rect x="36" y="0" width="28" height="100" fill="#00589c" />
      <rect x="0" y="36" width="100" height="28" fill="#00589c" />
      {/* Red cross inner */}
      <rect x="42" y="0" width="16" height="100" fill="#f3303e" />
      <rect x="0" y="42" width="100" height="16" fill="#f3303e" />
    </g>
  </svg>
);

export const FlagSlovakia = () => (
  <svg viewBox="0 0 100 100" width="100%" height="100%">
    <clipPath id="circleView">
      <circle cx="50" cy="50" r="50" />
    </clipPath>
    <g clipPath="url(#circleView)">
      <rect y="0" width="100" height="33.3" fill="#ffffff" />
      <rect y="33.3" width="100" height="33.4" fill="#0b4ea2" />
      <rect y="66.7" width="100" height="33.3" fill="#ee1c25" />
      {/* Shield (simplified) */}
      <g transform="translate(18, 16) scale(0.6)">
        <path d="M 15 10 L 45 10 A 1 1 0 0 1 45 40 A 15 15 0 0 1 15 40 Z" fill="#ee1c25" stroke="#ffffff" strokeWidth="2" />
        <rect x="27" y="16" width="6" height="24" fill="#ffffff" />
        <rect x="18" y="25" width="24" height="6" fill="#ffffff" />
      </g>
    </g>
  </svg>
);

export const FlagFinland = () => (
  <svg viewBox="0 0 100 100" width="100%" height="100%">
    <clipPath id="circleView">
      <circle cx="50" cy="50" r="50" />
    </clipPath>
    <g clipPath="url(#circleView)">
      <rect width="100" height="100" fill="#ffffff" />
      <rect x="30" y="0" width="24" height="100" fill="#002f6c" />
      <rect x="0" y="38" width="100" height="24" fill="#002f6c" />
    </g>
  </svg>
);

export const FlagHungary = () => (
  <svg viewBox="0 0 100 100" width="100%" height="100%">
    <clipPath id="circleView">
      <circle cx="50" cy="50" r="50" />
    </clipPath>
    <g clipPath="url(#circleView)">
      <rect y="0" width="100" height="33.3" fill="#c8102e" />
      <rect y="33.3" width="100" height="33.4" fill="#ffffff" />
      <rect y="66.7" width="100" height="33.3" fill="#436f4d" />
    </g>
  </svg>
);

export const FlagAzerbaijan = () => (
  <svg viewBox="0 0 100 100" width="100%" height="100%">
    <clipPath id="circleView">
      <circle cx="50" cy="50" r="50" />
    </clipPath>
    <g clipPath="url(#circleView)">
      <rect y="0" width="100" height="33.3" fill="#00b5e2" />
      <rect y="33.3" width="100" height="33.4" fill="#ef3340" />
      <rect y="66.7" width="100" height="33.3" fill="#509e2f" />
      {/* Crescent and star in white */}
      <circle cx="48" cy="50" r="8" fill="#ffffff" />
      <circle cx="50" cy="50" r="7.5" fill="#ef3340" />
      <polygon points="56,47 57,51 61,50 58,53 60,57 56,54 53,57 54,53 51,50 55,51" fill="#ffffff" />
    </g>
  </svg>
);

export const FlagArmenia = () => (
  <svg viewBox="0 0 100 100" width="100%" height="100%">
    <clipPath id="circleView">
      <circle cx="50" cy="50" r="50" />
    </clipPath>
    <g clipPath="url(#circleView)">
      <rect y="0" width="100" height="33.3" fill="#d90012" />
      <rect y="33.3" width="100" height="33.4" fill="#0033a0" />
      <rect y="66.7" width="100" height="33.3" fill="#f2a800" />
    </g>
  </svg>
);

export const FlagKazakhstan = () => (
  <svg viewBox="0 0 100 100" width="100%" height="100%">
    <clipPath id="circleView">
      <circle cx="50" cy="50" r="50" />
    </clipPath>
    <g clipPath="url(#circleView)">
      <rect width="100" height="100" fill="#00afca" />
      {/* Golden sun and eagle silhouette in center */}
      <circle cx="50" cy="50" r="14" fill="#ffc72c" />
      <path d="M 38 60 Q 50 48 62 60 Q 50 54 38 60 Z" fill="#ffc72c" />
      {/* Left pattern */}
      <rect x="4" y="0" width="6" height="100" fill="#ffc72c" opacity="0.8" />
    </g>
  </svg>
);

export const FlagBosnia = () => (
  <svg viewBox="0 0 100 100" width="100%" height="100%">
    <clipPath id="circleView">
      <circle cx="50" cy="50" r="50" />
    </clipPath>
    <g clipPath="url(#circleView)">
      <rect width="100" height="100" fill="#00209f" />
      {/* Yellow Triangle */}
      <polygon points="30,0 80,0 80,100" fill="#fecb00" />
      {/* Stars on the diagonal */}
      <circle cx="28" cy="15" r="2.5" fill="#ffffff" />
      <circle cx="35" cy="30" r="2.5" fill="#ffffff" />
      <circle cx="42" cy="45" r="2.5" fill="#ffffff" />
      <circle cx="49" cy="60" r="2.5" fill="#ffffff" />
      <circle cx="56" cy="75" r="2.5" fill="#ffffff" />
      <circle cx="63" cy="90" r="2.5" fill="#ffffff" />
    </g>
  </svg>
);

export const FlagLithuania = () => (
  <svg viewBox="0 0 100 100" width="100%" height="100%">
    <clipPath id="circleView">
      <circle cx="50" cy="50" r="50" />
    </clipPath>
    <g clipPath="url(#circleView)">
      <rect y="0" width="100" height="33.3" fill="#fdb913" />
      <rect y="33.3" width="100" height="33.4" fill="#006a44" />
      <rect y="66.7" width="100" height="33.3" fill="#c1272d" />
    </g>
  </svg>
);

export const FlagBulgaria = () => (
  <svg viewBox="0 0 100 100" width="100%" height="100%">
    <clipPath id="circleView">
      <circle cx="50" cy="50" r="50" />
    </clipPath>
    <g clipPath="url(#circleView)">
      <rect y="0" width="100" height="33.3" fill="#ffffff" />
      <rect y="33.3" width="100" height="33.4" fill="#00966e" />
      <rect y="66.7" width="100" height="33.3" fill="#d62612" />
    </g>
  </svg>
);

export const FlagGibraltar = () => (
  <svg viewBox="0 0 100 100" width="100%" height="100%">
    <clipPath id="circleView">
      <circle cx="50" cy="50" r="50" />
    </clipPath>
    <g clipPath="url(#circleView)">
      <rect y="0" width="100" height="66.7" fill="#ffffff" />
      <rect y="66.7" width="100" height="33.3" fill="#da121a" />
      {/* Red castle in center white part */}
      <rect x="42" y="35" width="16" height="25" fill="#da121a" />
      <rect x="36" y="45" width="28" height="15" fill="#da121a" />
    </g>
  </svg>
);

export const FlagMoldova = () => (
  <svg viewBox="0 0 100 100" width="100%" height="100%">
    <clipPath id="circleView">
      <circle cx="50" cy="50" r="50" />
    </clipPath>
    <g clipPath="url(#circleView)">
      <rect x="0" width="33.3" height="100" fill="#002b7f" />
      <rect x="33.3" width="33.4" height="100" fill="#fcd116" />
      <rect x="66.7" width="33.3" height="100" fill="#ce1126" />
      {/* Coat of arms simple circle */}
      <circle cx="50" cy="50" r="6" fill="#cc3300" stroke="#5c4033" strokeWidth="1.5" />
    </g>
  </svg>
);

export const FlagRomania = () => (
  <svg viewBox="0 0 100 100" width="100%" height="100%">
    <clipPath id="circleView">
      <circle cx="50" cy="50" r="50" />
    </clipPath>
    <g clipPath="url(#circleView)">
      <rect x="0" width="33.3" height="100" fill="#002b7f" />
      <rect x="33.3" width="33.4" height="100" fill="#fcd116" />
      <rect x="66.7" width="33.3" height="100" fill="#ce1126" />
    </g>
  </svg>
);

export const FlagAlbania = () => (
  <svg viewBox="0 0 100 100" width="100%" height="100%">
    <circle cx="50" cy="50" r="50" fill="#e41e26" />
    {/* Stylized Double-Headed Eagle */}
    <g fill="#000000" transform="translate(32, 32) scale(0.36)">
      <path d="M 50 15 L 60 40 L 90 20 L 75 55 L 98 65 L 70 75 L 50 95 L 30 75 L 2 65 L 25 55 L 10 20 L 40 40 Z" />
    </g>
  </svg>
);

export const FlagAustria = () => (
  <svg viewBox="0 0 100 100" width="100%" height="100%">
    <clipPath id="circleView">
      <circle cx="50" cy="50" r="50" />
    </clipPath>
    <g clipPath="url(#circleView)">
      <rect y="0" width="100" height="33.3" fill="#ed2939" />
      <rect y="33.3" width="100" height="33.4" fill="#ffffff" />
      <rect y="66.7" width="100" height="33.3" fill="#ed2939" />
    </g>
  </svg>
);

export const FlagSlovenia = () => (
  <svg viewBox="0 0 100 100" width="100%" height="100%">
    <clipPath id="circleView">
      <circle cx="50" cy="50" r="50" />
    </clipPath>
    <g clipPath="url(#circleView)">
      <rect y="0" width="100" height="33.3" fill="#ffffff" />
      <rect y="33.3" width="100" height="33.4" fill="#002f6c" />
      <rect y="66.7" width="100" height="33.3" fill="#e41e26" />
      {/* Coat of arms */}
      <circle cx="28" cy="28" r="5" fill="#002f6c" stroke="#ffffff" strokeWidth="1" />
    </g>
  </svg>
);

export const FlagScotland = () => (
  <svg viewBox="0 0 100 100" width="100%" height="100%">
    <clipPath id="circleView">
      <circle cx="50" cy="50" r="50" />
    </clipPath>
    <g clipPath="url(#circleView)">
      <rect width="100" height="100" fill="#005eb8" />
      <line x1="0" y1="0" x2="100" y2="100" stroke="#ffffff" strokeWidth="12" />
      <line x1="100" y1="0" x2="0" y2="100" stroke="#ffffff" strokeWidth="12" />
    </g>
  </svg>
);

export const FlagUkraine = () => (
  <svg viewBox="0 0 100 100" width="100%" height="100%">
    <clipPath id="circleView">
      <circle cx="50" cy="50" r="50" />
    </clipPath>
    <g clipPath="url(#circleView)">
      <rect y="0" width="100" height="50" fill="#0057b7" />
      <rect y="50" width="100" height="50" fill="#ffd700" />
    </g>
  </svg>
);

export const FlagMontenegro = () => (
  <svg viewBox="0 0 100 100" width="100%" height="100%">
    <clipPath id="circleView">
      <circle cx="50" cy="50" r="50" />
    </clipPath>
    <g clipPath="url(#circleView)">
      <rect width="100" height="100" fill="#c1272d" />
      {/* Gold Border */}
      <rect x="2" y="2" width="96" height="96" fill="none" stroke="#d4af37" strokeWidth="4" />
      {/* Coat of arms simple circle */}
      <circle cx="50" cy="50" r="12" fill="#d4af37" />
    </g>
  </svg>
);

// Map flag string representation to SVG element
export const getFlagIcon = (flagName) => {
  switch (flagName?.toLowerCase()) {
    case 'usa':
    case 'united states':
      return <FlagUSA />;
    case 'switzerland':
      return <FlagSwitzerland />;
    case 'spain':
      return <FlagSpain />;
    case 'iraq':
      return <FlagIraq />;
    case 'france':
      return <FlagFrance />;
    case 'côte d\'ivoire':
    case 'cote d\'ivoire':
    case 'ivory coast':
      return <FlagCotedIvoire />;
    case 'czechia':
    case 'czechia women':
      return <FlagCzechia />;
    case 'guatemala':
      return <FlagGuatemala />;
    case 'panama':
      return <FlagPanama />;
    case 'georgia':
    case 'georgia women':
      return <FlagGeorgia />;
    case 'faroe islands':
    case 'faroe islands women':
      return <FlagFaroeIslands />;
    case 'slovakia':
    case 'slovakia women':
      return <FlagSlovakia />;
    case 'finland':
    case 'finland women':
      return <FlagFinland />;
    case 'hungary':
    case 'hungary women':
      return <FlagHungary />;
    case 'azerbaijan':
    case 'azerbaijan women':
      return <FlagAzerbaijan />;
    case 'armenia':
    case 'armenia women':
      return <FlagArmenia />;
    case 'kazakhstan':
    case 'kazakhstan women':
      return <FlagKazakhstan />;
    case 'bosnia-herzegovina':
    case 'bosnia-herzegovina women':
      return <FlagBosnia />;
    case 'lithuania':
    case 'lithuania women':
      return <FlagLithuania />;
    case 'bulgaria':
    case 'bulgaria women':
      return <FlagBulgaria />;
    case 'gibraltar':
    case 'gibraltar women':
      return <FlagGibraltar />;
    case 'moldova':
    case 'moldova women':
      return <FlagMoldova />;
    case 'romania':
    case 'romania women':
      return <FlagRomania />;
    case 'albania':
    case 'albania women':
      return <FlagAlbania />;
    case 'austria':
    case 'austria women':
      return <FlagAustria />;
    case 'slovenia':
    case 'slovenia women':
      return <FlagSlovenia />;
    case 'scotland':
    case 'scotland women':
      return <FlagScotland />;
    case 'ukraine':
    case 'ukraine women':
      return <FlagUkraine />;
    case 'montenegro':
    case 'montenegro women':
      return <FlagMontenegro />;
    default:
      // Default placeholder flag (circle with letter)
      return (
        <svg viewBox="0 0 100 100" width="100%" height="100%">
          <circle cx="50" cy="50" r="50" fill="#2d2d2d" />
          <text x="50" y="58" fill="#888888" fontSize="28" fontWeight="bold" textAnchor="middle">⚽</text>
        </svg>
      );
  }
};
