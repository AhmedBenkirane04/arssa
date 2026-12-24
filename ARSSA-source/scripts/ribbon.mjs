// Original ARSSA filament illustration. Rebuild with node scripts/ribbon.mjs.
import {writeFileSync} from 'node:fs'
const {sin,cos,PI}=Math
const point=(t,p)=>{
 const q=t+.16*p*sin(3*t+.45)
 const a=(1+.37*p),b=1.93-.36*p*cos(t+.5)
 const x=a*sin(q)+b*sin(2*q)+.28*p
 const y=a*cos(q)-b*cos(2*q)+.25*p*sin(t)
 const z=-sin(3*q)+.46*p
 return [309+86*(x*.95+y*.26+.22*z),294-85*(y*.95-x*.26-.38*z)]
}
let paths=''
for(let j=0;j<=70;j++){
 const p=j/35-1
 const pair=arr=>arr.map(n=>n.toFixed(1)).join(' ')
 const pts=Array.from({length:40},(_,i)=>point(i*PI/20,p))
 let d='M'+pair(pts[0])
 for(let i=0;i<40;i++){
  const [a,b,c,e]=[-1,0,1,2].map(k=>pts[(i+k+40)%40])
  d+='C'+pair(b.map((v,k)=>v+(c[k]-a[k])/6))+' '+pair(c.map((v,k)=>v-(e[k]-b[k])/6))+' '+pair(c)
 }
 paths+='<path d="'+d+'Z" opacity="'+(.4+.44*(.5+.5*cos(p*4+.6))).toFixed(2)+'"/>'
}
const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 620">
<defs><linearGradient id="r" x1="0" x2=".85" y1="0" y2="1"><stop stop-color="#f3fff3"/><stop offset=".22" stop-color="#9bc3a5"/><stop offset=".43" stop-color="#56856d"/><stop offset=".62" stop-color="#d7f2d2"/><stop offset=".86" stop-color="#79ad90"/><stop offset="1" stop-color="#e0f6df"/></linearGradient></defs>
<g fill="none" stroke="url(#r)" stroke-width=".95">${paths}</g></svg>`
writeFileSync('public/ribbon.svg',svg)
