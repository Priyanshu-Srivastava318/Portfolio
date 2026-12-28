import {Navigation, Showcase, Contact} from './Studio'
import {createElement,useState} from 'react'
import {ArrowUpRight,ArrowDown,Menu,X, Github, Linkedin, CodeXml,Server,ChartNoAxesCombined,Download} from 'lucide-react'
import '@fontsource-variable/space-grotesk'
import '@fontsource/ibm-plex-mono/500.css'

const github='https://github.com/Priyanshu-Srivastava318'
const linkedin='https://www.linkedin.com/in/priyanshu-srivastava-dev/'
const email='priyanshusrivastava318@gmail.com'
const links=['Home','Expertise','Work','Experience','Achievements','Contact']
const projects=[
 [5,'U-Craft','Artists can list handmade work, accept Razorpay payments and track orders. I founded the marketplace and brought on 10+ artists after 30 interviews.','React / Node.js / MongoDB','www.u-craft.in','U-Craft-MERN-Based'],
 [2,'Inquisitor','Analysts can ask questions in plain English and search across 10,000+ daily security logs. I used Elasticsearch to index the events.','PostgreSQL / React / Elasticsearch','inquisitor-model.vercel.app','Inquisitor'],
 [1,'Bharat Freelance','Clients can rank applicants, hire freelancers and pay through escrow. Candidate ranking cut manual screening effort by half.','MERN / JWT / Razorpay','bharat-freelance.vercel.app','Bharat-Freelance'],
 [6,'Jobify · JobTrack','Track applications from submission to offer and compare a résumé against a job description with a 100-point match score.','React / Node.js / MongoDB','jobify-delta-three.vercel.app','Jobify'],
 [4,'HairCare AI','A guided assessment connects a web questionnaire to a machine learning model that suggests a personalised hair care routine.','MERN / Python','haircare-ai.vercel.app','Hairnet-AI'],
 [3,'LuminX','Upload a low-light photo and preview the enhanced image. I reduced processing time from one to two minutes to under 30 seconds.','React / Python / Vite','lumin-x-eight.vercel.app','Lumin-X-Image-Enhancement-Model-']
]
const jobs=[
 ['Desuka Fashion','SEO Executive & Web Developer','Sep 2026 – Present','I rebuilt the storefront in Next.js, improved page speed and tracked visitor behaviour with Clarity. Organic search impressions grew from zero to 20,000+ and the site now brings in 12–15 leads a day.'],
 ['TripLodge Universe','Web Development Intern','Jul – Aug 2026','I built seven Laravel admin modules for hotel operations, including bookings, settlements and OTA monitoring. I also added structured data and sitemaps for hotel listings.'],
 ['ShapeMySkills by Ducat','Full Stack & GenAI Intern','Jul – Aug 2025','I built three modules with React, Node.js and MongoDB, integrated generative AI APIs and automated regression checks with Jest. API response times fell by 30%.'],
 ['Skillrisers Infotech','Data Analyst Trainee','Jan – Feb 2024','I moved four spreadsheet workflows into data pipelines, saving three clients 30% of their manual reporting time.']
]
function Sculpture(){
 return <svg className="art" viewBox="0 0 700 700" aria-hidden="true">
 <defs>
 <linearGradient id="face" x2="1" y2=".6"><stop stopColor="#49627e"/><stop offset=".54" stopColor="#1a2434"/><stop offset="1" stopColor="#070a11"/></linearGradient>
 <linearGradient id="edge"><stop stopColor="#101726"/><stop offset=".48" stopColor="#344357"/><stop offset=".52" stopColor="#080c12"/><stop offset="1" stopColor="#04070b"/></linearGradient>
 <linearGradient id="fire"><stop stopColor="#993414"/><stop offset=".48" stopColor="#ff782b"/><stop offset=".55" stopColor="#ffe6a1"/><stop offset="1" stopColor="#e8410b"/></linearGradient>
 <radialGradient id="sun" cx=".32" cy=".25" r=".77"><stop stopColor="#fff5c2"/><stop offset=".5" stopColor="#ffb354"/><stop offset=".93" stopColor="#f54f19"/><stop offset="1" stopColor="#ffb989"/></radialGradient>
 <path id="tile" d="M-204 0 Q-217 -8 -201 -16 L-15 -109 Q0 -117 15 -109 L201 -16 Q217 -8 204 0 L15 97 Q0 105 -15 97Z"/>
 </defs>
 <g transform="rotate(-14 350 350)">
 {[525,453,381,309,237].map((y,i)=><g key={y} transform={'translate(350 '+y+')'}>
 <path d="M-210 -9V26Q-210 31 -202 35L-15 132Q0 140 15 132L202 35Q210 31 210 26V-9Z" fill="url(#edge)"/>
 <use href="#tile" y="12" fill={i===2?'url(#fire)':'url(#edge)'} className={i===2?'lit':''}/>
 <use href="#tile" fill="url(#face)" stroke={i===2?'#ff883d':'#576375'} strokeWidth=".8"/>
 </g>)}</g>
 <circle cx="486" cy="121" r="32" fill="url(#sun)" className="lit"/>
 </svg>
}
export default function App(){
 const [open,toggle]=useState(false)
 return <>
 <section id="Home">
 <header><a className="logo" href="#Home">Priyanshu<span>._</span></a>
 <nav className={open?'open':''}>{links.map((l,i)=><a key={l} href={'#'+l} onClick={()=>toggle(false)}><sup>0{i+1}</sup>// {l.toLowerCase()}</a>)}</nav>
 <a className="cv" href="/Priyanshu_Srivastava_CV.pdf" download>Resume <Download size={16}/></a>
 <button aria-label="Toggle navigation" aria-expanded={open} onClick={()=>toggle(!open)}>{open?<X/>:<Menu/>}</button></header>
 <Sculpture/>
 <div className="intro"><h1>Priyanshu Srivastava</h1><p>Full Stack Developer <span>/</span> React & Next.js</p></div>
 <aside><a href={github} aria-label="GitHub"><Github/></a><a href={linkedin} aria-label="LinkedIn"><Linkedin/></a></aside>
 <a className="scroll" href="#Expertise" aria-label="Scroll to expertise"><ArrowDown size={19}/></a>
 <small><a href="#Achievements">NCAT ’26 · AIR 2051 ↓</a><br/>Noida, India</small>
 </section>
 <Navigation links={links}/>
 <main>
 <section id="Expertise"><h2>My Expertise</h2>
 <div className="skills">{[[CodeXml,'Frontend','React & Next.js','I build responsive storefronts and dashboards, from product listings to booking and approval flows.'],[Server,'Backend','Node.js & Laravel','I build APIs for search, access control and payments with MongoDB, PostgreSQL and MySQL.'],[ChartNoAxesCombined,'Search','SEO & performance','I use structured data, sitemaps, Lighthouse and Clarity to help people find and navigate a site.']].map(([Icon,title,tools,copy])=><article key={title}>{createElement(Icon,{size:34})}<h3><u>{title}</u><br/>{tools}</h3><p>{copy}</p></article>)}</div>
 <pre aria-hidden="true">{`export function Portfolio() {
   return (
     <main>
       <Storefront artists={artists} />
       <LogSearch index="events" />
     </main>
   )
 }`}</pre></section>
 <section id="Work"><h2>My Work</h2><Showcase projects={projects}/><h3 className="more">More projects</h3><div className="gallery">
 {projects.slice(2).map(([id,name,desc,stack,url,repo])=><article key={id}><a className="shot" href={'https://'+url}><img loading="lazy" width="1440" height="850" src={'/'+id+'.webp'} alt={name+(id===3?' sign-in page':' website')}/></a>
 <div className="row"><h3><a href={'https://'+url}>{name} <ArrowUpRight/></a></h3><a href={github+'/'+repo} aria-label={name+' source code'}><Github size={20}/></a></div>
 <strong>{stack}</strong><p>{desc}</p></article>)}</div></section>
 <section id="Experience">
  <h2>Professional Experience</h2>
  <div className="career">
   <article className="current">
    <strong>Current role</strong>
    <a className="storefront" href="https://www.desukafashion.com/">
     <div>desukafashion.com <ArrowUpRight size={16}/></div>
     <span className="shop-window"><img src="/desuka.webp" width="1366" height="2930" alt="Visit the Desuka Fashion storefront"/></span>
    </a>
    <h3>{jobs[0][1]}</h3>
    <div className="company">{jobs[0][0]} <time>{jobs[0][2]}</time></div>
    <p>{jobs[0][3]}</p>
   </article>
   <div className="previous">
    <strong>Previous roles</strong>
    {jobs.slice(1).map(([name,role,date,copy])=>
     <details key={name}>
      <summary><time>{date}</time><b>{name}</b><em>{role}</em></summary>
      <p>{copy}</p>
     </details>)}
   </div>
  </div>
 </section>
 <section id="Achievements">
 <h2>Achievements</h2>
 <div className="honours">
 <article><strong>All India Rank</strong><h3>2051</h3><b>NCAT 2026</b><p>Among 8,00,000+ participants nationwide.</p></article>
 <article><strong>Melange Tech Fest</strong><h3>Winner</h3><b>Ideathon 2025</b><p>Presented the winning idea at Melange Tech Fest.</p></article>
 <article><strong>COER Roorkee</strong><h3>Top 10</h3><b>National Hackathon</b><p>Finalist among 105 competing teams.</p></article>
 </div>
 </section>
 </main>
 <Contact email={email} linkedin={linkedin} github={github}/>
 </>
}
