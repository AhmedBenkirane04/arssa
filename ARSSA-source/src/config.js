const env=import.meta.env
const email=(env.VITE_CONTACT_EMAIL||'ahmedbenkiran30@gmail.com').trim()
const safeUrl=(value,domain)=>{
  try{
    const u=new URL(value)
    if(u.protocol==='https:'&&(!domain||u.hostname===domain||u.hostname.endsWith('.'+domain))&&!u.username&&!u.password)return u
  }catch{ /* No URL configured. */ }
}
export const config={
  site:safeUrl(env.VITE_SITE_URL)?.origin||'',
  calendar:safeUrl(env.VITE_CALENDLY_URL,'calendly.com')?.href,
  email:/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)?email:'',
  prices:{fr:[env.VITE_PRICE_CONNECT_FR,env.VITE_PRICE_BUILD_FR],en:[env.VITE_PRICE_CONNECT_EN,env.VITE_PRICE_BUILD_EN]}
}
