import React from 'react';

// Specialized SVG icons for social media
const SocialIcon = ({ type }) => {
  switch (type.toLowerCase()) {
    case 'instagram':
      return (
        <svg className="of-social-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
        </svg>
      );
    case 'facebook':
      return (
        <svg className="of-social-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
        </svg>
      );
    case 'twitter':
      return (
        <svg className="of-social-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>
        </svg>
      );
    case 'youtube':
      return (
        <svg className="of-social-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
          <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
        </svg>
      );
    case 'tiktok':
      return (
        <svg className="of-social-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
          <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
        </svg>
      );
    case 'audioboom':
      return (
        <svg className="of-social-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2v20M17 5v14M22 9v6M7 5v14M2 9v6" />
        </svg>
      );
    default:
      return null;
  }
};

export default function Footer() {
  const socials = [
    { platform: 'Instagram', handle: '@onefootball', type: 'instagram' },
    { platform: 'Facebook', handle: '@OneFootball.de', type: 'facebook' },
    { platform: 'Twitter', handle: '@OneFootball', type: 'twitter' },
    { platform: 'Youtube', handle: '@OneFootball', type: 'youtube' },
    { platform: 'TikTok', handle: '@onefootball', type: 'tiktok' },
    { platform: 'AudioBoom', handle: '@OneFootball', type: 'audioboom' },
  ];

  const linkColumns = [
    {
      title: 'Quick Links',
      links: ['All matches', 'All teams', 'All competitions', 'Betting UK', 'Betting India', 'Betting Canada', 'Betting South Africa']
    },
    {
      title: 'About Us',
      links: ['Company', 'Careers', 'Contact Us', 'Help Center']
    },
    {
      title: 'Partner With Us',
      links: ['Sales', 'CLFP', 'Publisher', 'Brand Solutions']
    },
    {
      title: 'Legal',
      links: ['Imprint', 'Privacy Policy', 'Terms and Conditions', 'EU DSA Information', 'Editorial Policy', 'Licenses', 'OFC White Paper', 'Privacy Settings']
    },
    {
      title: 'More OneFootball',
      links: ['App Store', 'Google Play', 'OneFootball Merch', 'TV App']
    }
  ];

  return (
    <footer className="of-footer">
      <div className="of-footer-inner">
        {/* Social Cards Section */}
        <div className="of-social-row">
          <h3 className="of-social-title">Follow OneFootball</h3>
          <div className="of-social-grid">
            {socials.map((social, idx) => (
              <a
                key={idx}
                href={`#${social.platform}`}
                className="of-social-card"
                onClick={(e) => e.preventDefault()}
              >
                <SocialIcon type={social.type} />
                <span className="of-social-platform">{social.platform}</span>
                <span className="of-social-handle">{social.handle}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Links Columns Grid */}
        <div className="of-footer-links-grid">
          {linkColumns.map((col, idx) => (
            <div key={idx} className="of-footer-col">
              <span className="of-footer-col-title">{col.title}</span>
              <ul className="of-footer-col-list">
                {col.links.map((link, lIdx) => (
                  <li key={lIdx}>
                    <a
                      href={`#${link.toLowerCase().replace(/ /g, '-')}`}
                      className="of-footer-link"
                      onClick={(e) => e.preventDefault()}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="of-footer-bottom">
          {/* <span className="of-copyright">© 2026 OneFootball</span> */}
          <div className="of-footer-logo">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
              fill="#888888"
            >
              <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-4 6h-2v2h2v2h-2v2h-2v-2H9v-2h2V9H9V7h6v2z" />
            </svg>
            <span style={{ fontSize: '13px', fontWeight: '800', color: '#888888', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              OneFootball
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
