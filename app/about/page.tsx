import Link from "next/link";
import { SiteHeader, SiteFooter, PageIntro } from "../../components/SiteChrome";

export default function Page() {
  return <main><SiteHeader /><PageIntro eyebrow="AURELLE STUDIO" title="A little more" italic="about us." description="A fictional salon concept built to demonstrate a refined, modern digital experience." />
    <section className="editorial-page">
      <div className="editorial-image about-image" />
      <div><p className="eyebrow">OUR PHILOSOPHY</p><h2>Beauty should feel<br /><em>like your own.</em></h2><p>We imagine a studio where thoughtful consultation, considered treatments and a calm atmosphere come together. The experience begins by listening and ends with details that feel personal.</p><p>Every element of AURELLE is sample portfolio content. The name, team, services and studio story are fictional and can be replaced for a real salon.</p><Link className="dark-button" href="/services">EXPLORE TREATMENTS ↗</Link></div>
    </section><section className="editorial-band"><p className="eyebrow">THE AURELLE APPROACH</p><h2>Listen first. Keep it personal.<br /><em>Enjoy the pause.</em></h2><p>From consultation to finishing touch, every step should feel clear, comfortable and considered.</p></section>
    <SiteFooter /></main>;
}