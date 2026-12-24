"use client";

import Link from "next/link";

export function SiteHeader() {
  return <>
    <div className="demo-banner">PORTFOLIO CONCEPT · SAMPLE CONTENT · NO REAL BOOKINGS ARE CREATED</div>
    <header className="topbar">
      <Link className="wordmark" href="/">AURELLE<span>STUDIO</span></Link>
      <nav>
        <Link href="/about">Our Story</Link><Link href="/services">Treatments</Link><Link href="/artists">Artists</Link><Link href="/gallery">Gallery</Link><Link href="/faq">FAQs</Link><Link href="/contact">Contact</Link>
      </nav>
      <Link className="header-link" href="/booking">BOOK A VISIT <span>↗</span></Link>
    </header>
  </>;
}

export function SiteFooter() {
  return <footer className="site-footer">
    <div className="footer-main"><Link className="wordmark footer-mark" href="/">AURELLE<span>STUDIO</span></Link><p>Make a little space for yourself.</p><Link className="footer-book" href="/booking">BOOK A SAMPLE VISIT ↗</Link></div>
    <div className="footer-bottom"><span>FICTIONAL SALON CONCEPT · PORTFOLIO DEMO</span><span>NO REAL BOOKINGS · NO DATA STORAGE</span><Link href="/">BACK TO HOME ↑</Link></div>
  </footer>;
}

export function PageIntro({ eyebrow, title, italic, description }: { eyebrow: string; title: string; italic: string; description: string }) {
  return <section className="page-intro"><p className="eyebrow">{eyebrow}</p><h1>{title} <em>{italic}</em></h1><p>{description}</p></section>;
}
