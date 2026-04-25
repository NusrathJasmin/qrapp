import React from "react";

/** Same QR types as `QRTypeSelection` — keep titles aligned with the app. */
const qrTypes = [
  {
    key: "url",
    title: "URL",
    desc: "Open any website, landing page, or deep link from a single scan.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
      </svg>
    ),
  },
  {
    key: "smart-qr",
    title: "Smart QR",
    desc: "One code with destinations you can change over time—without reprinting.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="3" height="3" rx="0.5" />
        <rect x="18" y="14" width="3" height="3" rx="0.5" />
        <rect x="14" y="18" width="3" height="3" rx="0.5" />
        <rect x="18" y="18" width="3" height="3" rx="0.5" />
      </svg>
    ),
  },
  {
    key: "digital-business-card",
    title: "Digital Business Card",
    desc: "Profiles, contact, socials, media, and modular sections—always up to date.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
  },
  {
    key: "wifi",
    title: "WiFi",
    desc: "Share SSID and password so guests connect with a scan—no manual typing.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 12.55a11 11 0 0 1 14.08 0" />
        <path d="M1.42 9a16 16 0 0 1 21.16 0" />
        <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
        <line x1="12" y1="20" x2="12.01" y2="20" />
      </svg>
    ),
  },
  {
    key: "pdf",
    title: "PDF",
    desc: "Point a code at one PDF—spec sheets, menus, or handbooks visitors can open instantly.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
      </svg>
    ),
  },
  {
    key: "pdf-gallery",
    title: "PDF Gallery",
    desc: "A browsable library of PDFs behind one QR—ideal for portfolios and multi-doc hubs.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="8" y="5" width="12" height="16" rx="2" />
        <rect x="4" y="3" width="12" height="16" rx="2" />
        <line x1="7" y1="8" x2="14" y2="8" />
        <line x1="7" y1="12" x2="14" y2="12" />
      </svg>
    ),
  },
  {
    key: "event-ticket",
    title: "Event Ticket",
    desc: "Branded tickets with event details—great for check-in and attendee experience.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 9a3 3 0 0 1 0 6v5h20v-5a3 3 0 0 1 0-6V4H2z" />
        <line x1="12" y1="4" x2="12" y2="22" strokeDasharray="2 3" />
      </svg>
    ),
  },
  {
    key: "event",
    title: "Event",
    desc: "Promote an event with date, venue, imagery, and actions—all from one scan.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
        <path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01" />
      </svg>
    ),
  },
  {
    key: "coupon",
    title: "Coupon",
    desc: "Offers, codes, and redemption-friendly layouts for promotions and campaigns.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
        <line x1="7" y1="7" x2="7.01" y2="7" />
      </svg>
    ),
  },
  {
    key: "product",
    title: "Product",
    desc: "Showcase products with imagery, pricing, and links—turn scans into discovery.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
        <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
        <line x1="12" y1="22.08" x2="12" y2="12" />
      </svg>
    ),
  },
  {
    key: "smart-feedback",
    title: "Smart Feedback",
    desc: "Collect structured feedback after a scan—useful for service, venues, and teams.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        <line x1="9" y1="10" x2="15" y2="10" />
        <line x1="9" y1="14" x2="13" y2="14" />
      </svg>
    ),
  },
];

const QRGenerationCard = () => (
  <section className="landing-full-card-section" id="qr-solutions">
    <div className="landing-full-card">
      <div className="landing-full-card-header">
        <span className="landing-full-card-tag">WHAT YOU CAN BUILD</span>
        <h2 className="landing-full-card-title">Every QR type in QRapp</h2>
        <p className="landing-full-card-desc">
          The same types you choose when creating a code in the app—URLs, cards, documents,
          events, commerce, and more. Sign up on the root domain, then manage everything from your workspace.
        </p>
      </div>
      <div className="landing-full-card-grid">
        {qrTypes.map((item) => (
          <div key={item.key} className="landing-full-card-item">
            <div className="landing-full-card-item-icon">{item.icon}</div>
            <h3 className="landing-full-card-item-title">{item.title}</h3>
            <p className="landing-full-card-item-desc">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default QRGenerationCard;
