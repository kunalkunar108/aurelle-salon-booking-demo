import Link from "next/link";
import { SiteHeader, SiteFooter, PageIntro } from "../../components/SiteChrome";

const groups = [
 {name:"Hair",intro:"A fresh shape, a new tone or a polished finish.",items:[["Signature Haircut","60 min","₹1,200"],["The Atelier Blowout","45 min","₹900"],["Custom Hair Colour","120 min","₹3,500"]]},
 {name:"Skin",intro:"Time set aside for care, comfort and hydration.",items:[["Signature Glow Facial","60 min","₹1,800"],["Bridal Skin Ritual","90 min","₹2,800"]]},
 {name:"Nails",intro:"The finishing details, carefully looked after.",items:[["Gel Manicure","60 min","₹1,100"],["The Slow Pedicure","75 min","₹1,400"]]}
];
export default function Page(){return <main><SiteHeader/><PageIntro eyebrow="THE SAMPLE MENU" title="Find your" italic="ritual." description="Explore the illustrative treatments below. Services, durations and prices are placeholders for this portfolio concept."/><section className="editorial-page menu-page"><div>{groups.map((g)=><article className="route-menu-group" key={g.name}><p className="eyebrow">THE MENU</p><h2>{g.name}</h2><p>{g.intro}</p>{g.items.map(i=><div className="route-menu-item" key={i[0]}><div><h3>{i[0]}</h3><small>{i[1]}</small></div><strong>{i[2]}</strong></div>)}</article>)}</div><div className="editorial-image services-image"/></section><section className="editorial-band"><p>All menu details are fictional sample content.</p><Link className="dark-button" href="/booking">BOOK A SAMPLE VISIT ↗</Link></section><SiteFooter/></main>}