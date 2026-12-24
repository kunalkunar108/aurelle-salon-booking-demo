"use client";

import { useMemo, useState } from "react";

type Service = { id: string; name: string; category: string; duration: number; price: number; description: string };
type Stylist = { id: string; name: string; role: string; initials: string };

const services: Service[] = [
  { id: "signature-cut", name: "Signature Haircut", category: "Hair", duration: 60, price: 1200, description: "A tailored cut, wash and finish." },
  { id: "blowout", name: "The Atelier Blowout", category: "Hair", duration: 45, price: 900, description: "Polished volume with a lasting finish." },
  { id: "hair-colour", name: "Custom Hair Colour", category: "Hair", duration: 120, price: 3500, description: "Personalised colour consultation and application." },
  { id: "glow-facial", name: "Signature Glow Facial", category: "Skin", duration: 60, price: 1800, description: "A restorative facial tailored to your skin." },
  { id: "bridal-glow", name: "Bridal Skin Ritual", category: "Skin", duration: 90, price: 2800, description: "A calming, radiance-focused skin treatment." },
  { id: "gel-manicure", name: "Gel Manicure", category: "Nails", duration: 60, price: 1100, description: "Shape, care and a high-shine gel finish." },
  { id: "spa-pedicure", name: "The Slow Pedicure", category: "Nails", duration: 75, price: 1400, description: "An unhurried treatment for hands and feet." },
];

const stylists: Stylist[] = [
  { id: "any", name: "Any available artist", role: "We'll find the right match", initials: "A" },
  { id: "maya", name: "Maya Kapoor", role: "Senior Hair Artist", initials: "MK" },
  { id: "isha", name: "Isha Mehta", role: "Skin & Wellness Specialist", initials: "IM" },
  { id: "tara", name: "Tara Sen", role: "Nail Artist", initials: "TS" },
];

const times = ["10:00 AM", "10:45 AM", "11:30 AM", "12:15 PM", "01:30 PM", "02:15 PM", "03:00 PM", "03:45 PM", "04:30 PM", "05:15 PM", "06:00 PM"];

const money = (amount: number) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(amount);
const dateLabel = (value: string) => new Date(value + "T12:00:00").toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

export default function Home() {
  const [step, setStep] = useState(1);
  const [serviceId, setServiceId] = useState("signature-cut");
  const [stylistId, setStylistId] = useState("any");
  const [date, setDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().slice(0, 10);
  });
  const [time, setTime] = useState("11:30 AM");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const [reference, setReference] = useState("");

  const service = services.find((item) => item.id === serviceId) ?? services[0];
  const stylist = stylists.find((item) => item.id === stylistId) ?? stylists[0];
  const minDate = new Date(Date.now() + 86400000).toISOString().slice(0, 10);
  const maxDate = new Date(Date.now() + 45 * 86400000).toISOString().slice(0, 10);
  const grouped = useMemo(() => ["Hair", "Skin", "Nails"].map((category) => ({ category, items: services.filter((item) => item.category === category) })), []);

  function completeBooking(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || !/^[6-9]\d{9}$/.test(phone)) return;
    setReference("AUR-" + Math.random().toString(36).slice(2, 8).toUpperCase());
    setConfirmed(true);
    setStep(4);
  }

  function reset() {
    setStep(1); setConfirmed(false); setName(""); setPhone(""); setEmail(""); setTime("11:30 AM"); setReference("");
  }

  return (
    <main>
      <header className="topbar">
        <a className="wordmark" href="#" aria-label="Aurelle home">AURELLE<span>STUDIO</span></a>
        <nav><a href="#experience">The experience</a><a href="#services">Treatments</a><a href="#booking">Appointments</a></nav>
        <a className="header-link" href="#booking">BOOK A VISIT <span>↗</span></a>
      </header>

      <section className="hero">
        <div className="hero-image" aria-hidden="true"><div className="image-wash" /></div>
        <div className="hero-copy">
          <p className="eyebrow">A MOMENT, JUST FOR YOU</p>
          <h1>Beauty in<br /><em>your own</em> time.</h1>
          <p className="hero-description">Thoughtful treatments. Considered details. A little space to feel like yourself again.</p>
          <a className="dark-button" href="#booking">RESERVE YOUR MOMENT <span>↗</span></a>
          <div className="hero-note"><span className="note-line" /> THE AURELLE EXPERIENCE</div>
        </div>
        <div className="hero-index">01 — 03</div>
      </section>

      <section className="intro" id="experience">
        <p className="eyebrow">THE ART OF TAKING TIME</p>
        <h2>Not just an appointment.<br /><em>A ritual of your own.</em></h2>
        <p>From the first consultation to the final touch, every visit is shaped around you. Choose your treatment, find your moment, and leave the rest to us.</p>
      </section>

      <section className="services-section" id="services">
        <div className="section-heading"><div><p className="eyebrow">A CURATED MENU</p><h2>Find your <em>ritual.</em></h2></div><p>Thoughtfully selected services<br />for the way you want to feel.</p></div>
        <div className="service-preview">
          <div className="service-photo hair-photo"><span>01 / HAIR</span></div>
          <div className="service-photo skin-photo"><span>02 / SKIN</span></div>
          <div className="service-photo nail-photo"><span>03 / NAILS</span></div>
        </div>
        <div className="service-captions"><div><h3>Hair, considered.</h3><p>Shape, colour & expression</p></div><div><h3>Skin, restored.</h3><p>Care that starts with you</p></div><div><h3>Details, perfected.</h3><p>The finishing touch</p></div></div>
      </section>

      <section className="booking-section" id="booking">
        <div className="booking-aside">
          <p className="eyebrow">YOUR TIME STARTS HERE</p>
          <h2>Make room<br />for <em>yourself.</em></h2>
          <p className="aside-copy">A few thoughtful choices are all it takes. Select your treatment and we&apos;ll take you through the rest.</p>
          <div className="aside-detail"><span>01</span><div><strong>Made around you</strong><small>Choose the service that feels right.</small></div></div>
          <div className="aside-detail"><span>02</span><div><strong>Your time, your way</strong><small>Pick a date and a time that works.</small></div></div>
          <div className="aside-detail"><span>03</span><div><strong>All set</strong><small>Review your details before confirming.</small></div></div>
          <p className="demo-note">DEMO EXPERIENCE · BOOKINGS ARE NOT SAVED</p>
        </div>

        <div className="booking-panel">
          <div className="booking-topline"><span>APPOINTMENT REQUEST</span><span>STEP 0{Math.min(step, 3)} / 03</span></div>
          <div className="progress"><span style={{ width: step === 1 ? "33.33%" : step === 2 ? "66.66%" : "100%" }} /></div>

          {confirmed ? (
            <div className="confirmation">
              <div className="confirm-mark">✓</div>
              <p className="eyebrow">YOUR MOMENT IS RESERVED</p>
              <h2>Thank you,<br /><em>{name.split(" ")[0]}.</em></h2>
              <p className="confirm-copy">This is a sample confirmation for the AURELLE booking demo. No real appointment has been created.</p>
              <div className="reference"><span>DEMO REFERENCE</span><strong>{reference}</strong></div>
              <div className="summary-list">
                <div><span>TREATMENT</span><strong>{service.name}</strong></div>
                <div><span>DATE & TIME</span><strong>{dateLabel(date)} · {time}</strong></div>
                <div><span>ARTIST</span><strong>{stylist.name}</strong></div>
                <div><span>ESTIMATED TOTAL</span><strong>{money(service.price)}</strong></div>
              </div>
              <button className="dark-button full-button" onClick={reset}>MAKE ANOTHER DEMO BOOKING ↗</button>
            </div>
          ) : (
            <>
              {step === 1 && <div className="step-content">
                <p className="eyebrow">FIRST, THE IMPORTANT PART</p><h2>Choose your <em>treatment.</em></h2><p className="step-subtitle">Select the experience you&apos;d like to make time for.</p>
                {grouped.map((group) => <div className="service-group" key={group.category}><p className="group-label">{group.category}</p>{group.items.map((item) => <button className={"service-option " + (serviceId === item.id ? "selected" : "")} key={item.id} onClick={() => setServiceId(item.id)}><span className="radio-dot" /><span className="service-info"><strong>{item.name}</strong><small>{item.description} · {item.duration} min</small></span><strong className="service-price">{money(item.price)}</strong></button>)}</div>)}
                <div className="field-block"><label htmlFor="stylist">PREFERRED ARTIST</label><select id="stylist" value={stylistId} onChange={(e) => setStylistId(e.target.value)}>{stylists.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</select></div>
                <button className="dark-button full-button" onClick={() => setStep(2)}>CONTINUE TO DATE & TIME <span>→</span></button>
              </div>}

              {step === 2 && <div className="step-content">
                <p className="eyebrow">LET&apos;S FIND YOUR MOMENT</p><h2>Choose your <em>time.</em></h2><p className="step-subtitle">Select a date and one of our sample appointment times.</p>
                <div className="field-block"><label htmlFor="date">PREFERRED DATE</label><input id="date" type="date" value={date} min={minDate} max={maxDate} onChange={(e) => setDate(e.target.value)} /></div>
                <div className="field-block"><label>AVAILABLE TIMES · SAMPLE SLOTS</label><div className="time-grid">{times.map((t, i) => <button key={t} className={"time-option " + (time === t ? "selected" : "") + (i === 3 || i === 7 ? " unavailable" : "")} disabled={i === 3 || i === 7} onClick={() => setTime(t)}>{t}</button>)}</div><small className="field-hint">Unavailable slots are illustrative only, not live availability.</small></div>
                <div className="step-actions"><button className="text-button" onClick={() => setStep(1)}>← BACK</button><button className="dark-button" onClick={() => setStep(3)}>CONTINUE <span>→</span></button></div>
              </div>}

              {step === 3 && <form className="step-content" onSubmit={completeBooking}>
                <p className="eyebrow">ALMOST YOURS</p><h2>Your details, <em>please.</em></h2><p className="step-subtitle">Just the essentials for this sample booking.</p>
                <div className="field-block"><label htmlFor="name">FULL NAME</label><input id="name" required maxLength={70} value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" /></div>
                <div className="field-block"><label htmlFor="phone">PHONE NUMBER</label><input id="phone" required inputMode="numeric" pattern="[6-9][0-9]{9}" maxLength={10} value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))} placeholder="10-digit mobile number" /><small className="field-hint">Enter a valid 10-digit Indian mobile number.</small></div>
                <div className="field-block"><label htmlFor="email">EMAIL ADDRESS <span>OPTIONAL</span></label><input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" /></div>
                <div className="review-box"><div><span>TREATMENT</span><strong>{service.name}</strong></div><div><span>WHEN</span><strong>{dateLabel(date)} · {time}</strong></div><div><span>ARTIST</span><strong>{stylist.name}</strong></div><div><span>ESTIMATED TOTAL</span><strong>{money(service.price)}</strong></div></div>
                <p className="privacy-note">Demo only: these details are used in this browser session to display a sample confirmation. They are not sent to a server or stored in a database.</p>
                <div className="step-actions"><button type="button" className="text-button" onClick={() => setStep(2)}>← BACK</button><button type="submit" className="dark-button">CONFIRM DEMO BOOKING <span>↗</span></button></div>
              </form>}
            </>
          )}
        </div>
      </section>

      <footer><a className="wordmark footer-mark" href="#">AURELLE<span>STUDIO</span></a><p>Make a little space for yourself.</p><span>CONCEPT SALON WEBSITE · BOOKING DEMO</span></footer>
    </main>
  );
}