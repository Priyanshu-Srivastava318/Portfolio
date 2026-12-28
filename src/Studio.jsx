import {useEffect,useState} from 'react'
import '@fontsource/poppins/latin-600.css'

export function Navigation({links}){
 const [active,set]=useState('')
 useEffect(()=>{
  function update(){
   const id=links.filter(l=>document.getElementById(l).getBoundingClientRect().top<innerHeight*.42).pop()
   set(scrollY+innerHeight>=document.documentElement.scrollHeight-5?'Contact':id)
  }
  document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:"instant"})
  update()
  window.addEventListener('scroll',update)
  return ()=>window.removeEventListener('scroll',update)
 },[links])
 return <nav aria-label="Section shortcuts" className={'dock '+(active && active!=='Home'?'visible':'')}>{links.map((l,i)=><a key={l} aria-current={active===l?'location':undefined} href={'#'+l}><sup>0{i+1}</sup><span className="slashes">// </span>{l==="Achievements"?"awards":l.toLowerCase()}</a>)}</nav>
}

function Phone(){
 return <div className="phone">
 {Array.from({length:10},(_,i)=><i key={i} style={{transform:'translateZ(-'+(i+1)+'px)'}}/>)}
 <div className="glass"><img src="/craft.webp" alt="U-Craft mobile storefront"/></div>
 <div className="back"><b/><em>U·C</em></div>
 </div>
}
function Laptop(){
 return <div className="laptop">
 <div className="lid"><div className="display"><img src="/logs.webp" alt="Inquisitor security log search and features"/></div></div>
 <div className="base"><div/><i/></div>
 </div>
}
export function Showcase({projects}){
 useEffect(()=>{
  const watcher=new IntersectionObserver(entries=>{
   entries.forEach(({target,isIntersecting})=>target.classList.toggle('playing',isIntersecting))
  },{threshold:0.24})
  document.querySelectorAll('.stage, .storefront').forEach(stage=>watcher.observe(stage))
  return ()=>watcher.disconnect()
 },[])
 return projects.slice(0,2).map(([id,name,,,url,repo],i)=>
 <div className={'feature '+(i?'computer':'store')} key={id}>
 <div className="story">
 <strong>0{i+1} / {i?'Security tools':'Artist marketplace'}</strong>
 <h2>{i?'Inquisitor':'U-Craft'}</h2>
 <p>{i?'“Show me failed logins in the last hour.” Inquisitor turns questions like this into searches across 10,000+ security events a day.': 'I started U-Craft after 30 conversations with artists and buyers. Today, 10+ artists have a place to list their work, take payments and track orders.'}</p>
 <a className="visit" href={'https://'+url}>View project ↗</a>
 <a className="source" href={'https://github.com/Priyanshu-Srivastava318/'+repo}>GitHub ↗</a>
 </div>
 <a className="stage" href={'https://'+url} aria-label={'Visit '+name}>
 <svg viewBox="0 0 600 500" aria-hidden="true"><ellipse cx="300" cy="255" rx="290" ry="137" transform="rotate(-32 300 255)"/><circle r="5"><animateMotion dur="9s" repeatCount="indefinite" path="M54 409a290 137 -32 1 1 492 -308a290 137 -32 1 1 -492 308"/></circle></svg>
 {i?<Laptop/>:<Phone/>}</a>
 </div>)
}
export function Contact({email,linkedin,github}){
 return <section id="Contact">
 <div className="reach"><h2>Let’s work<br/>together.</h2>
 <p>Have a role or a project in mind? I’d love to hear what you’re building.</p>
 <a href={'mailto:'+email}>{email}</a>
 <footer><a href={github}>GitHub ↗</a><a href={linkedin}>LinkedIn ↗</a><a href="#Home">Top ↑</a></footer></div>
 <div className="portrait"><img src={new URL('./PRofile.jpg',import.meta.url).href} alt="Priyanshu Srivastava"/><h3>Priyanshu<br/>Srivastava</h3><p>Based in Noida, India.</p><p>B.Tech in Computer Science, IMS Engineering College, Ghaziabad · 2026</p></div>
 <div className="wins"><h3>Vice President</h3><p>Promoted from Secretary in my third year to Vice President of Advitiya Cultural Society in my final year.</p></div>
 <div className="clubs"><h3>50+ members</h3><p>I led teams across five cultural clubs at IMS Engineering College.</p></div>
 </section>
}
