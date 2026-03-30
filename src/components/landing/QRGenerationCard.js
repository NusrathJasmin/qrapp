import React from "react";

const qrTypes = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
      </svg>
    ),
    title: "URL / Link",
    desc: "Send users to any webpage, landing page, or digital content instantly.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
    title: "vCard / Contact",
    desc: "Share contact details—name, phone, email—so people can save with one tap.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 12.55a11 11 0 0 1 14.08 0" />
        <path d="M1.42 9a16 16 0 0 1 21.16 0" />
        <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
        <line x1="12" y1="20" x2="12.01" y2="20" />
      </svg>
    ),
    title: "Wi‑Fi",
    desc: "Let guests connect to your network by scanning—no typing passwords.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <polyline points="10 9 9 9 8 9" />
      </svg>
    ),
    title: "Plain text",
    desc: "Display a message, promo code, or instructions when scanned.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    ),
    title: "Business card",
    desc: "Dynamic digital cards with links, socials, and contact—always up to date.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <polygon points="10 8 16 12 10 16 10 8" />
      </svg>
    ),
    title: "Video / Media",
    desc: "Link to videos, PDFs, or images for richer engagement.",
  },
];

const QRGenerationCard = () => (
  <section className="landing-full-card-section">
    <div className="landing-full-card">
      <div className="landing-full-card-header">
        <span className="landing-full-card-tag">QR GENERATION</span>
        <h2 className="landing-full-card-title">Create & manage QR codes your way</h2>
        <p className="landing-full-card-desc">
          Generate QR codes in seconds. Choose the type that fits your need—links, contacts, Wi‑Fi, text, business cards, or media—and share anything with a simple scan.
        </p>
      </div>
      <div className="landing-full-card-grid">
        {qrTypes.map((item) => (
          <div key={item.title} className="landing-full-card-item">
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
