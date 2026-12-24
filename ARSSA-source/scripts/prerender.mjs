import {build} from 'vite'
import {mkdir,readFile,writeFile} from 'node:fs/promises'
await build({build:{ssr:'src/server.jsx',outDir:'.ssr',emptyOutDir:true}})
const {render}=await import('../.ssr/server.js')
const base=await readFile('dist/index.html','utf8')
await mkdir('dist/fr',{recursive:true})
let origin
for(const lang of ['fr','en']){
 const {html,title,description,site}=render(lang)
 origin=site
 const path=lang==='fr'?'/fr/':'/'
 const seo=[
 '<meta name="description" content="'+description+'">',
 '<meta property="og:type" content="website">',
 '<meta property="og:title" content="'+title+'">',
 '<meta property="og:description" content="'+description+'">',
 '<meta property="og:locale" content="'+(lang==='fr'?'fr_FR':'en_US')+'">',
 '<meta name="twitter:card" content="summary_large_image">',
 '<meta property="og:image" content="'+site+'/media/hero-menswear.jpg">',
 ...(site?['<link rel="canonical" href="'+site+path+'">','<link rel="alternate" hreflang="fr" href="'+site+'/fr/">','<link rel="alternate" hreflang="en" href="'+site+'/">','<link rel="alternate" hreflang="x-default" href="'+site+'/">']:[]),
 '<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org','@type':'Organization',name:'ARSSA',description,...(site?{url:site}:{} )})+'</script>'
 ].join('\n')
 const doc=base.replace('lang="en"','lang="'+lang+'"').replace(/<title>.*?<\/title>/,'<title>'+title+'</title>').replace('<!--seo-->',()=>seo).replace('<div id="root"></div>',()=>'<div id="root">'+html+'</div>')
 if(!doc.includes('<h1')||!doc.includes('og:title'))throw Error('Missing prerendered content')
 await writeFile('dist'+path+'index.html',doc)
}
await writeFile('dist/robots.txt','User-agent: *\nAllow: /\n'+(origin?'Sitemap: '+origin+'/sitemap.xml\n':''))
if(origin)await writeFile('dist/sitemap.xml','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>'+origin+'/</loc></url><url><loc>'+origin+'/fr/</loc></url></urlset>')
