import {useState,useRef,useEffect} from 'react'
import {LazyMotion,domAnimation,m,MotionConfig} from 'framer-motion'
import {Headset,Box,Sparkles,ArrowRight,Play,Menu,X,Plus,ChevronLeft,ChevronRight,ArrowUpRight,Check,Copy} from 'lucide-react'
import {copy} from './copy'
import {config} from './config'
import Dashboard from './Dashboard'
const anchors=['services','demo','tarifs']
function Languages({lang}){
 const go=e=>{if(location.hash)e.currentTarget.hash=location.hash}
 return <div className="languages" aria-label="Langue / Language"><a href="/fr/" onClick={go} lang="fr" hrefLang="fr" aria-current={lang==='fr'?'page':undefined}>FR</a><span>/</span><a href="/" onClick={go} lang="en" hrefLang="en" aria-current={lang==='en'?'page':undefined}>EN</a></div>
}
function Logo(){return <a className="logo" href="#top" aria-label="ARSSA">ARSSA</a>}
function Nav({t,lang,open}){
 const [show,setShow]=useState(false)
 useEffect(()=>{const hide=e=>{if(e.key==='Escape')setShow(false)};window.addEventListener('keydown',hide);return()=>window.removeEventListener('keydown',hide)},[])
 return <header className="wrap flex items-center justify-between">
  <Logo/><nav id="mainnav" className={show?'visibleNav':''}>
   {t.nav.map((n,i)=><a key={n} href={'#'+anchors[i]} onClick={()=>setShow(false)}>{n}</a>)}
   <a className="mobileCall" href="#contact" onClick={()=>setShow(false)}>{t.call}</a>
  </nav>
  <div className="top-actions flex items-center"><Languages lang={lang}/><i/><button className="btn" onClick={()=>open("book")}>{t.call}<ArrowUpRight/></button>
  <button aria-label={show?t.close:t.menu} aria-controls="mainnav" aria-expanded={show} className="hamb" onClick={()=>setShow(!show)}>{show?<X/>:<Menu/>}</button></div>
 </header>
}
function Media({mode,index,t,lang,open}){
 const shots=['sales','carts','alerts','daily','account',lang==='fr'?'track':'en-track','shop','insights']
 const names=[...t.images,t.cards[1][0],t.shop,t.cards[5][0]]
 const step=d=>open('shots',(index+d+shots.length)%shots.length)
 useEffect(()=>{if(mode!=='shots')return
  function key(e){if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)}
  window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key)
 })
 return <>
   <h2 id="modalTitle">VAREN</h2>
   <div className="switch flex flex-wrap gap-2">{['film','short','shots','dashboard'].map((s,i)=><button key={s} aria-pressed={mode===s} onClick={()=>open(s)}>{[t.film,t.clip,t.gallery,t.summary][i]}</button>)}</div>
   {mode==='dashboard'?<div className="preview forest"><Dashboard {...{t,lang,open}}/></div>:mode==='shots'?<div className="shots">
    <div className="flex items-center justify-between"><button aria-label={lang==='fr'?'Précédente':'Previous'} onClick={()=>step(-1)}><ChevronLeft/></button><b aria-live="polite">{index+1}/{shots.length} · {names[index]}</b><button aria-label={lang==='fr'?'Suivante':'Next'} onClick={()=>step(1)}><ChevronRight/></button></div>
    <div key={index} className="scroller"><img src={'/media/'+shots[index]+'.png'} alt={names[index]}/></div></div>:
   <video key={mode} autoPlay controls playsInline preload="metadata" className={mode} aria-label={t.play} src={mode==='film'?'/media/VAREN-'+lang.toUpperCase()+'.mp4':'/media/VAREN-Reels-TikTok-EN.mp4'}/>}
   <p className="notice">{t.fiction}</p>
 </>
}
function Booking({t,lang,plan}){
 const [selected,setSelected]=useState(plan),[platform,setPlatform]=useState(''),[need,setNeed]=useState(''),[copied,setCopied]=useState(false)
 const summary=[t.plans[selected],platform.trim(),need.trim()].filter(Boolean).join('\n')
 const [manual,setManual]=useState(false)
 const calendar=config.calendar
 const intro=lang==='fr'?'Bonjour ARSSA,\n\nJe souhaite convenir d’un appel pour discuter de mon projet. Voici quelques précisions.':'Hello ARSSA,\n\nI would like to schedule a call about my project. Here are a few details.'
 const subject=lang==='fr'?'ARSSA — Demande de rendez-vous':'ARSSA — Call request'
 const mailLink='mailto:'+config.email+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(intro+'\n\n'+summary)
 if(calendar)return <><h2 id="modalTitle">{t.call}</h2><iframe title="Calendly" src={calendar} className="calendar"/><a className="text-link" href={calendar} target="_blank" rel="noopener noreferrer">{t.external} <ArrowUpRight/></a></>
 return <><h2 id="modalTitle">{t.brief}</h2><p className="notice">{config.email?t.instructions:t.offline}</p>
 <div className="brief" onChange={()=>{setCopied(false);setManual(false)}}>
  <label>{t.service}<select value={selected} onChange={e=>setSelected(Number(e.target.value))}>{t.plans.map((o,i)=><option value={i} key={i}>{o}</option>)}</select></label>
  <label>{t.platform}<input value={platform} onChange={e=>setPlatform(e.target.value)} placeholder="Shopify, WooCommerce…" maxLength={160}/></label>
  <label>{t.need}<textarea rows={3} maxLength={800} value={need} onChange={e=>setNeed(e.target.value)}/></label>
  <div className="flex gap-3 flex-wrap">
  {config.email&&<a className="btn" href={mailLink}>{t.mail}<ArrowUpRight/></a>}
  <button className="text-link" onClick={async()=>{try{await navigator.clipboard.writeText(summary);setCopied(true)}catch{setManual(true)}}}>{copied?t.copied:t.copy}{copied?<Check/>:<Copy/>}</button>

  </div>
  {manual&&<textarea aria-label={t.copy} readOnly value={summary} onFocus={e=>e.target.select()}/>}
 </div></>
}
function Modal({modal,t,lang,open,close}){
 const ref=useRef(null)
 useEffect(()=>{const el=ref.current;el.showModal();document.body.style.overflow='hidden'
 return()=>{el.close();document.body.style.overflow=''}},[])
 return <dialog ref={ref} aria-labelledby="modalTitle" onCancel={close} onClick={e=>{if(e.target===ref.current)close()}} className={modal.mode==='book'?'booking':''}>
  <div className="modal-inner"><button className="x" aria-label={t.close} onClick={close}><X/></button>
  {modal.mode==='book'?<Booking t={t} lang={lang} plan={modal.index}/>:<Media {...modal} {...{t,lang,open}}/>}</div></dialog>
}
function Services({t}){
 const groups=[[Headset,0,2],[Box,1,4],[Sparkles,3,5]]
 return <section className="wrap split" id="services">
  <div><span className="eyebrow">{t.services}</span><h2>{t.less[0]}<br/>{t.less[1]}</h2></div>
  <div>{groups.map(([Icon,a,b],i)=><details key={i} name="services">
   <summary><Icon strokeWidth={1.5}/>{t.groups[i]}<Plus/></summary>
   {[a,b].map(k=><p key={k}><strong>{t.cards[k][0]}</strong> {t.cards[k][1]}</p>)}
  </details>)}</div>
 </section>
}
function Demo({t,open}){
 return <section className="wrap demo" id="demo">
  <button className="poster" onClick={()=>open('film')} aria-label={t.play+' — '+t.film}>
   <span className="eyebrow">{t.notice}</span>
   <strong>VAREN</strong><span>{t.shop}</span>
   <span className="play"><Play size={18} fill="currentColor"/>{t.watch} <small>01:30</small></span>
  </button>
  <div className="formats">{[t.clip,t.gallery,t.summary].map((s,i)=>
   <button key={i} onClick={()=>open(['short','shots','dashboard'][i])}>{s}<ArrowUpRight/></button>)}</div>
 </section>
}
export default function App({lang}){
 const t=copy[lang], [modal,setModal]=useState(null)
 const open=(mode,index=0)=>setModal({mode,index})
 return <LazyMotion features={domAnimation}><MotionConfig reducedMotion="user">
  <a className="skip" href="#main">{t.skip}</a>
  <div className="forest intro" id="top"><Nav {...{t,lang,open}}/>
   <section className="wrap hero" id="main">
    <m.div className="hero-copy" initial={{y:8}} animate={{y:0}} transition={{duration:.55}}>
     <div className="eyebrow">{t.tag}</div>
     <h1>{t.heading[0]}<br/><em>{t.heading[1]}</em></h1>
     <p>{t.lead}</p>
     <div className="heroactions">
      <button className="btn" onClick={()=>open('book')}>{t.talk}<ArrowRight/></button>
      <button className="watch" onClick={()=>open('film')}><span><Play fill="currentColor"/></span>{t.watch}</button>
     </div>
    </m.div>
    <div className="art" aria-hidden="true"><img src="/ribbon.svg" alt="" width="640" height="620" fetchPriority="high"/></div>
   </section>
  </div>
  <main>
   <Services t={t}/><Demo {...{t,open}}/>
   <section className="wrap offers" id="tarifs">
    <span className="eyebrow">{t.pricing}</span>
    <h2>{t.offerTitle}</h2>
    <div className="plans">{t.offers.map(([title,desc],i)=><article key={i}>
     <h3>{title}</h3><p>{desc}</p>
     <div><strong>{config.prices[lang][i]||t.quote}</strong><button className="text-link" onClick={()=>open('book',i)}>{t.estimate}<ArrowUpRight/></button></div>
    </article>)}</div>
   </section>
   <section className="wrap split questions" id="faq"><h2>{t.faq}</h2>
    <div><details name="faq"><summary>{t.process}<Plus/></summary>
     {t.steps.map(([name,body],i)=><p key={name}><strong>{i+1}. {name}</strong> {body}</p>)}
    </details>
    {t.questions.map(([q,a])=><details key={q} name="faq"><summary>{q}<Plus/></summary><p>{a}</p></details>)}</div>
   </section>
  </main>
  <div className="forest"><section id="contact" className="wrap contact">
   <h2>{t.cta}</h2><button className="btn" onClick={()=>open('book')}>{config.calendar?t.call:config.email?t.request:t.prep}<ArrowUpRight/></button>
  </section>
  <footer className="wrap"><Logo/>{config.email&&<a href={'mailto:'+config.email}>{config.email}</a>}<a href="#faq">FAQ</a><Languages lang={lang}/></footer></div>
  {modal&&<Modal {...{modal,t,lang,open}} close={()=>setModal(null)}/>}
 </MotionConfig></LazyMotion>
}
