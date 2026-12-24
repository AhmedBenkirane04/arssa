import {renderToString} from 'react-dom/server'
import App from './App'
import {copy} from './copy'
import {config} from './config'
export function render(lang){
 const t=copy[lang]
 return {html:renderToString(<App lang={lang}/>),title:t.title,description:t.description,site:config.site}
}
