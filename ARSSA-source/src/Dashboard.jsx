import {useState} from 'react'
import {House,ShoppingCart,Tag,Package,MessageSquare,Workflow,Box,Sparkles,ArrowRight,ChevronDown} from 'lucide-react'
const icons=[House,ShoppingCart,Tag,Package,MessageSquare,Workflow,Box]
// Paid order counts from the fictional 30-day VAREN fixture.
const paid=[5,6,4,7,8,6,5,7,6,9,7,8,10,8,6,9,8,10,7,11,10,8,9,12,10,13,9,12,13,5]
function Chart({days,t,lang}){
 const total=paid.slice(-days).reduce((a,b)=>a+b,0)
 const values=paid.map((_,i)=>{
  const recent=paid.slice(Math.max(0,i-4),i+1)
  return recent.reduce((a,b)=>a+b,0)/recent.length
 }).slice(-days)
 const points=values.map((v,i)=>[i*322/(days-1),86-v*84/16])
 const path=points.map(([x,y],i)=>{
  if(!i)return 'M0 '+y
  const [a,b]=points[i-1]
  const y0=points[i-2]?.[1]??b
  const y3=points[i+1]?.[1]??y
  return 'C'+(a+(x-a)/3)+' '+(b+(y-y0)/6)+' '+(x-(x-a)/3)+' '+(y-(y3-b)/6)+' '+x+' '+y
 }).join(' ')
 const tick=i=>lang==='fr'?'J'+(i+1):'D'+(i+1)
 return <svg viewBox="0 0 354 111" role="img" aria-label={t.chart+' · '+total+' '+t.details[0]}>
  <title>{t.chart}</title><defs><linearGradient id="wash" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#8fb795" stopOpacity=".56"/><stop offset="1" stopColor="#8fb795" stopOpacity=".06"/></linearGradient></defs>
  {[0,1,2,3,4].map(i=><g key={i}><path d={'M28 '+(4+i*21)+'h322'} stroke="#deded7" strokeWidth=".6"/><text x="21" y={7+i*21} textAnchor="end">{16-i*4}</text></g>)}
  <g transform="translate(28 2)"><path d={path+' L322 86 H0Z'} fill="url(#wash)"/><path d={path} stroke="#267246" strokeWidth="1.65" fill="none"/><circle cx="322" cy={points.at(-1)[1]} r="2.6" fill="#267246"/></g>
  {[0,1,2,3,4].map(i=><text key={i} x={28+i*80.5} y="103" textAnchor={i===0?'start':i===4?'end':'middle'}>{tick(Math.round(i*(days-1)/4))}</text>)}
 </svg>
}
export default function Dashboard({t,lang,open}){
 const [days,setDays]=useState(30)
 const sum=paid.slice(-days).reduce((a,b)=>a+b,0)
 const items=[[ShoppingCart,t.sales,sum,t.details[0],0],[Box,t.stock,3,t.dash[2],2],[MessageSquare,t.tickets,5,t.details[3],5]]
 const actions=[()=>setDays(30),()=>open('shots',4),()=>open('shots',6),()=>open('shots',2),()=>open('shots',5),()=>open('shots',1),()=>open('film')]
 return <div className="dash" aria-label={t.pause} role="group">
  <div className="dashnav">
   <strong>ARSSA</strong>
   {icons.map((Icon,i)=><button type="button" key={i} onClick={actions[i]}><Icon/>{t.dash[i]}</button>)}
  </div>
  <section className="dashbody">
   <div className="flex justify-between items-center"><b>{t.summary}</b>
    <label className="period"><select value={days} aria-label={t.chart} onChange={e=>setDays(Number(e.target.value))}>
     {[7,14,30].map(n=><option key={n} value={n}>{lang==='fr'?n+' '+t.period:'Last '+n+' days'}</option>)}
    </select><ChevronDown/></label></div>
   <Chart days={days} t={t} lang={lang}/>
   <div className="dashmetrics">{items.map(([I,k,v,description,target])=><button key={k} onClick={()=>open('shots',target)}>
    <I/><span>{k}</span><strong>{v}</strong><small>{description}</small>
   </button>)}</div>
   <button className="ask" onClick={()=>open('shots',7)}><span><Sparkles/></span><div><b>{t.ask}</b><small>{t.answer}</small></div><ArrowRight/></button>
  </section>
  <small className="sample">{t.sample} · VAREN</small>
 </div>
}
