import { Link } from 'react-router-dom';
import './home-sections.css';

const stats = [
 ['code','3M+','Lines of Code Shipped'], ['rocket','250+','Products Shipped'], ['badge','12+','Years of Delivery Experience'], ['globe','8+','Countries Served']
];
const reviews = [
 ['Clutch','clutch','4.9','Acclaimed as a top software and game development company 2026'],
 ['DesignRush','designrush','4.9','Recognized among top game and mobile app development companies 2026'],
 ['GoodFirms','goodfirms','5.0','Acknowledged among the top software and game consulting experts 2026'],
 ['Techreviewer','techreviewer','5.0','Ranked among top software and game development companies of 2026'],
 ['Trustpilot','trustpilot','4.9','Ranked among the leading game and app development companies for 2026'],
 ['Trustindex','trustindex',null,'Customer feedback and reviews']
];
function StatIcon({name}){
 const paths={code:<><path d="m12 7-9 9 9 9m8-18 9 9-9 9"/></>,rocket:<><path d="M13 19c-1-5 1-11 7-15 3-2 6-2 9-2 0 3 0 6-2 9-4 6-10 8-15 7M12 12H8l-5 6h8m9 1v5l-6 5v-8M8 22c-4 0-6 3-6 8 5 0 8-2 8-6"/><circle cx="22" cy="9" r="2"/></>,badge:<><path d="M16 3a5 5 0 0 1 5 3 5 5 0 0 1 6 6 5 5 0 0 1 0 8 5 5 0 0 1-6 6 5 5 0 0 1-10 0 5 5 0 0 1-6-6 5 5 0 0 1 0-8 5 5 0 0 1 6-6 5 5 0 0 1 5-3Z"/><path d="m11 16 4 4 7-8"/></>,globe:<><circle cx="16" cy="16" r="13"/><ellipse cx="16" cy="16" rx="6" ry="13"/><path d="M3 16h26"/></>};
 return <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}
export default function Section02(){
 return <section className="af-about af-home-section" id="about-overview" aria-labelledby="af-about-title">
   <div className="af-about-heading"><h2 id="af-about-title">Who We Are. Learn About us</h2><p>We are a dynamic team of innovators, storytellers, and visionaries dedicated<br className="af-desktop-break"/> to transforming ideas into extraordinary experiences.</p></div>
   <div className="af-about-columns af-about-revised">
     <div className="af-review-panel"><div className="af-review-grid">{reviews.map(([name,logo,rating,description])=><article key={name} className="af-review-card"><div className="af-review-top"><img src={`/home-portfolio/review-logos/${logo}.png`} alt={name}/>{rating && <span className="af-review-rating"><span aria-hidden="true">★</span> {rating}</span>}</div><p>{description}</p></article>)}</div></div>
     <div className="af-about-right"><div className="af-stat-grid">{stats.map(([icon,value,description])=><article className="af-stat-card" key={value}><StatIcon name={icon}/><div><strong>{value}</strong><p>{description}</p></div></article>)}</div><Link to="/about" className="af-about-button uc-btn uc-btn-primary">Who We Are. Learn About us</Link></div>
   </div>
 </section>;
}
