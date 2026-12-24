import {createRoot,hydrateRoot} from 'react-dom/client'
import '@fontsource-variable/inter/wght.css'
import './style.css'
import App from './App'
import {copy} from './copy'
const lang=location.pathname.split('/')[1]==='fr'?'fr':'en'
document.documentElement.lang=lang
document.title=copy[lang].title
const root=document.getElementById('root')
const app=<App lang={lang}/>
if(root.hasChildNodes())hydrateRoot(root,app)
else createRoot(root).render(app)

