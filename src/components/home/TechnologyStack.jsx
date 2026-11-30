import { useState } from 'react';
import './home-sections.css';
const technologies={
 'Mobile Apps':{'iOS':['Swift','UI Kit','RxSwift','Combine','MVVM','Alamofire','Core Data'],'Android':['Kotlin','MVVM','RxJava','Java','Retrofit','Jetpack']},
 'Web Platforms':{'Frontend':['React js','Next.js','Angular','Vue','TypeScript','HTML5','CSS','JavaScript','GraphQL','Material UI','REST API'],'Backend':['Node.js','Python','Scala','PHP','Java','Spring','.NET','Laravel'],'CMS':['WordPress','Magento','Shopify','Contentful','Strapi']},
 'Cross Platforms':{'React':['Redux','MobX','RxJS','Redux Thunk'],'Flutter':['Bloc','Dart','MVVM','Rx Dart']},
 'Games':{'Engines':['Unreal','Unity','Godot','CryEngine'],'Servers':['Nakama','Photon','AWS','Jenkins']},
 'Database':{'Database':['MongoDB','MySQL','MsSQL','DynamoDB','PostgreSQL','IBM','Redis','Elasticsearch']},
 'Cloud & DevOps':{'DevOps':['Nginx','Docker','Kubernetes','Gradle','Jenkins'],'Cloud':['AWS','Appium','Azure','Rackspace','Linode','Firebase','Oracle Cloud','Heroku']}
};
const assets={'Swift':'swift.svg','Combine':'swift.svg','Kotlin':'kotlin.svg','Java':'java.svg','React js':'react.svg','Next.js':'nextjs.svg','TypeScript':'typescript-blue.svg','GraphQL':'graphql.svg','Node.js':'nodejs_logo.svg','Python':'python.svg','MongoDB':'mongodb.svg','Redis':'redis.svg','AWS':'aws.svg','Docker':'docker.svg','Kubernetes':'kubernetes.svg','Azure':'azure.svg','Firebase':'firebase.svg'};
const initials={'UI Kit':'UI','Core Data':'Co','REST API':'Re','PostgreSQL':'Pg','DynamoDB':'Dy','Material UI':'M','JavaScript':'JS','HTML5':'5','CSS':'CSS','MVVM':'MV','TypeScript':'TS','RxSwift':'Rx','RxJava':'Rx','RxJS':'Rx','Rx Dart':'Rx','Redux Thunk':'Rx'};
export default function TechnologyStack(){
 const [active,setActive]=useState('Mobile Apps');
 const tabs=Object.keys(technologies);
 return <section className="af-technologies af-home-section" id="technologies" aria-labelledby="af-tech-title">
   <div className="af-portfolio-head"><h2 id="af-tech-title">Technologies We Work With</h2><p>Modern technologies for reliable, scalable digital solutions.</p></div>
   <div className="af-tech-layout"><div className="af-tech-tabs" role="tablist" aria-label="Technology platforms" aria-orientation="vertical">{tabs.map((tab,i)=><button key={tab} id={`af-tech-tab-${i}`} type="button" className={`uc-btn ${tab===active?'uc-btn-primary':'uc-btn-ghost'}`} role="tab" aria-controls="af-tech-panel" aria-selected={tab===active} tabIndex={tab===active?0:-1} onClick={()=>setActive(tab)} onKeyDown={e=>{const offset=e.key==='ArrowDown'||e.key==='ArrowRight'?1:e.key==='ArrowUp'||e.key==='ArrowLeft'?-1:0;if(offset||e.key==='Home'||e.key==='End'){e.preventDefault();const n=e.key==='Home'?0:e.key==='End'?tabs.length-1:(i+offset+tabs.length)%tabs.length;setActive(tabs[n]);document.getElementById(`af-tech-tab-${n}`)?.focus();}}}>{tab}<span aria-hidden="true">›</span></button>)}</div>
   <div className="af-tech-content" id="af-tech-panel" role="tabpanel" aria-labelledby={`af-tech-tab-${tabs.indexOf(active)}`} tabIndex={0}>{Object.entries(technologies[active]).map(([heading,items])=><div className="af-tech-group" key={heading}><h3>{heading}</h3><div className="af-tech-grid">{items.map(name=><div key={name} className="af-tech-item">{assets[name]?<img src={`/legacy/media/tech/${assets[name]}`} alt="" loading="lazy"/>:<span className="af-tech-fallback" aria-hidden="true">{initials[name]||name.slice(0,2)}</span>}<span>{name}</span></div>)}</div></div>)}</div></div>
 </section>;
}
