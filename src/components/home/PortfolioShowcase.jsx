import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import studies from '../../data/caseStudies.json';
import galleries from '../../data/portfolioGalleries.json';
import './home-sections.css';

const configurations = {
  Web: { subtitle: 'Websites, ecommerce and web experiences designed to convert.', filters: ['Logistic','Fashion','Fitness','Medical','Paint','Automotive','Web App'], items: [
    ['LUXE — Minimal Fashion Store','Logistic','Website'], ['Atelier Noir Editorial','Fashion','Website'], ['FitLife — Fitness Studio','Paint','Website'], ['MediCare+ Patient Portal','Medical','Web App'], ['Estate Prime Listings','Fitness','Website'], ['Volt — Automotive Configurator','Automotive','Web App'], ['Flow — Analytics Dashboard','Fitness','Web App'] ] },
  App: { subtitle: 'Complete mobile and product UI concepts across iOS, Android and cross-platform apps.', filters: ['iOS','Android'], items: [
    ['Finora Finance','iOS','App UI'], ['Wellnest Health','iOS','App UI'], ['Mori Banking','iOS','App UI'], ['Taskly Planner','Android','App UI'], ['PulsePay Wallet','Android','App UI'], ['Fixit Services','Android','App UI'] ] },
  Software: { subtitle: 'Complete Software Development', filters: ['SaaS','CRM'], items: [
    ['Finora Finance','CRM','Software'], ['Wellnest Health','CRM','Software'], ['Mori Banking','CRM','Software'], ['Taskly Planner','SaaS','Software'], ['PulsePay Wallet','SaaS','Software'], ['Fixit Services','SaaS','Software'] ] },
  Marketing: { subtitle: 'Campaign, social, lifecycle and content systems built around measurable growth.', filters: ['Social Media','Branding Campaigns'], items: [
    ['Social Growth','Social Media','Campaign'], ['Launch Lab','Branding Campaigns','Campaign'], ['MailFlow','Social Media','Campaign'], ['Content Hub','Social Media','Campaign'], ['Creator Pulse','Social Media','Campaign'], ['Brand Story','Branding Campaigns','Campaign'] ] }
};
const categories = Object.keys(configurations);
function projectsFor(category) {
  const reference = configurations[category].items.map(([title,filter,type],i)=>({title,filter,type,image:`/home-portfolio/${category.toLowerCase()}-${i+1}.webp`, id:`${category}-${i}`, ...(category==='Web'&&i===0 ? {image:'/home-portfolio/web-1-preview-top.webp', gallery:['/home-portfolio/web-1-preview-top.webp','/home-portfolio/web-1-preview-lower.webp']} : {})}));
  const extras = studies.filter(s=>category==='App' ? s.categories.includes('Mobile Apps') : category==='Software' ? s.categories.some(c=>c==='CRM'||c==='ERP') : false).map(s=>({title:s.title,filter:category==='App'?'Android':s.categories.includes('CRM')?'CRM':'ERP',type:category==='App'?'App UI':'Software',image:s.image,id:s.slug,slug:s.slug,alt:s.imageAlt,gallery:galleries[s.slug]}));
  return [...reference,...extras];
}
// Long artwork travels exactly to its bottom; short thumbnails get a gentle
// pan/zoom without stretching the original image or inventing page content.
function ProjectImage({project}) {
 const [short,setShort]=useState(false);
 const frame=useRef(null);
 const track=useRef(null);
 const images=project.id==='Web-0'?project.gallery:[project.image];
 useEffect(()=>{
   const measure=()=>{
     const f=frame.current, t=track.current;
     if(!f||!t) return;
     f.style.setProperty('--project-frame-height',`${f.clientHeight}px`);
     const overflow=Math.max(0,t.offsetHeight-f.clientHeight);
     f.style.setProperty('--project-travel',`${-overflow}px`);
     f.style.setProperty('--project-duration',`${Math.min(7,Math.max(1.8,overflow/105))}s`);
     setShort(overflow<8);
   };
   const observer=new ResizeObserver(measure);
   if(frame.current) observer.observe(frame.current);
   if(track.current) observer.observe(track.current);
   measure();
   return ()=>observer.disconnect();
 },[project.image]);
 return <div className={`af-project-image${short?' af-project-image-short':''}`} ref={frame}><div className="af-project-image-track" ref={track}>{images.map((src,i)=><img key={src} src={src} alt={i===0?(project.alt||`${project.title} portfolio preview`):''} loading={i===0?'lazy':'eager'} decoding="async"/>)}</div></div>;
}
export default function PortfolioShowcase({fullPage=false,initialCategory='Web',initialFilter='All'}){
 const firstCategory=fullPage&&(initialCategory==='All'||categories.includes(initialCategory))?initialCategory:'Web';
 const [category,setCategory]=useState(firstCategory);
 const [filter,setFilter]=useState(initialFilter==='All'||configurations[firstCategory]?.filters.includes(initialFilter)||(firstCategory==='Software'&&initialFilter==='ERP')?initialFilter:'All');
 const [preview,setPreview]=useState(null);
 const dialog=useRef(null);
 const scroller=useRef(null);
 const trigger=useRef(null);
 const config=configurations[category]||{subtitle:'Explore our websites, mobile apps, software and marketing projects.',filters:[]};
 const allProjects=category==='All'?categories.flatMap(projectsFor):projectsFor(category);
 const projects=allProjects.filter(p=>filter==='All'||p.filter===filter||(filter==='Web App'&&p.type==='Web App')||(filter==='ERP'&&studies.some(s=>s.slug===p.slug&&s.categories.includes('ERP'))));
 const shown=fullPage?projects:projects.slice(0,6);
 const Heading=fullPage?'h1':'h2';
 const moreParams=new URLSearchParams({category:category.toLowerCase()});
 if(filter!=='All')moreParams.set('filter',filter);
 useEffect(()=>{
   if(!preview||!dialog.current) return;
   const d=dialog.current;
   const previousOverflow=document.body.style.overflow;
   document.body.style.overflow='hidden';
   if(!d.open) d.showModal();
   if(scroller.current) scroller.current.scrollTop=0;
   return ()=>{document.body.style.overflow=previousOverflow;if(d.open)d.close();};
 },[preview]);
 function chooseCategory(c){setCategory(c);setFilter('All');}
 function chooseFilter(f){setFilter(f);}
 function openPreview(p,e){trigger.current=e.currentTarget;setPreview(p);}
 function closePreview(){dialog.current?.close();setPreview(null);}
 function onDialogClose(){setPreview(null);trigger.current?.focus({preventScroll:true});}
 return <section className="af-portfolio af-home-section" id="portfolio" aria-labelledby="af-portfolio-title">
   <div className="af-portfolio-shell">
   <div className="af-portfolio-head af-section-split"><div><Heading id="af-portfolio-title">See Our Portfolio</Heading></div><p>{config.subtitle}</p></div>
   <div className="af-portfolio-controls">
     <div className="af-portfolio-primary" role="group" aria-label="Portfolio categories">{(fullPage?['All',...categories]:categories).map(c=><button type="button" key={c} className={`uc-btn ${category===c?'uc-btn-primary':'uc-btn-ghost'}`} aria-pressed={category===c} onClick={()=>chooseCategory(c)}>{c==='All'?'All Projects':c}</button>)}</div>
     {category!=='All'&&<div className="af-portfolio-secondary" role="group" aria-label="Filter projects">{['All',...config.filters,...(category==='Software'?['ERP']:[])].map(f=><button key={f} type="button" className={`uc-btn ${filter===f?'uc-btn-primary':'uc-btn-ghost'}`} aria-pressed={filter===f} onClick={()=>chooseFilter(f)}>{f}</button>)}</div>}
   </div>
   <div className="af-portfolio-grid">{shown.map(p=><button className="af-project-card" key={p.id} type="button" onClick={e=>openPreview(p,e)} aria-haspopup="dialog"><ProjectImage project={p}/><div className="af-project-body"><div className="af-project-meta"><span>{p.filter}</span><span>{p.type}</span></div><div className="af-project-bottom"><div><span className="af-project-view">View Project</span><h3>{p.title}</h3></div><span className="af-project-arrow" aria-hidden="true">↗</span></div></div></button>)}</div>
   {!fullPage&&<div className="af-portfolio-more"><Link className="uc-btn uc-btn-primary" to={`/portfolio?${moreParams.toString()}`}>See More</Link></div>}
   {shown.length===0&&<p className="af-portfolio-empty">No projects in this category yet. Choose another filter.</p>}
   </div>
   <dialog ref={dialog} className="af-project-dialog" aria-label={preview?`${preview.title} project preview`:'Project preview'} onClose={onDialogClose} onCancel={closePreview} onClick={e=>{if(e.target===dialog.current)closePreview();}}>{preview&&<><button className="af-dialog-close" type="button" onClick={closePreview} aria-label="Close project preview" autoFocus>×</button><div className="af-preview-scroll" ref={scroller} tabIndex={0} aria-label="Scrollable project images">{(preview.gallery?.length?preview.gallery:[preview.image]).map((src,i)=><img key={src} src={src} alt={`${preview.title} — preview ${i+1}`} decoding="async"/>)}{preview.slug&&<div className="af-preview-actions"><Link className="uc-btn uc-btn-primary" onClick={closePreview} to={`/case-studies/${preview.slug}`}>Read full case study ↗</Link></div>}</div></>}</dialog>
 </section>;
}
