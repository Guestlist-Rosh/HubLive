import { CONFIG } from './config.js';

document.documentElement.classList.add('js');

export { CONFIG };

export const GENRES = ['House','Garage','Electronic','DnB','Jungle','Reggae','RnB','HipHop','Pop','Live Music','Disco','Other'];
export const CATEGORIES = ['Music','Events'];

export const hasSupabase = () => CONFIG.supabaseAnonKey && !CONFIG.supabaseAnonKey.startsWith('PASTE_');

export async function getSupabase(){
  if(!hasSupabase()) return null;
  if(!window.supabase) throw new Error('Supabase client failed to load.');
  return window.supabase.createClient(CONFIG.supabaseUrl, CONFIG.supabaseAnonKey);
}

export function escapeHTML(value=''){
  return String(value).replace(/[&<>'"]/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[char]));
}

export function readingTime(text=''){
  const words = String(text).trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 220));
}

export function formatDate(date){
  return new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'short',year:'numeric'}).format(new Date(date));
}

export function toast(message, type='ok'){
  const node = document.createElement('div');
  node.className = `toast ${type}`;
  node.setAttribute('role', type === 'error' ? 'alert' : 'status');
  node.setAttribute('aria-live', type === 'error' ? 'assertive' : 'polite');
  node.textContent = message;
  document.body.append(node);
  requestAnimationFrame(()=>node.classList.add('show'));
  setTimeout(()=>{node.classList.remove('show'); setTimeout(()=>node.remove(),250);},3500);
}

export function initShell(){
  document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
  const toggle = document.querySelector('[data-menu-toggle]');
  const menu = document.querySelector('[data-menu]');
  toggle?.setAttribute('aria-expanded','false');
  toggle?.setAttribute('aria-label','Open menu');
  const closeMenu = () => {
    if(!menu || !toggle) return;
    menu.classList.remove('open');
    toggle.setAttribute('aria-expanded','false');
    toggle.setAttribute('aria-label','Open menu');
    toggle.textContent='☰';
  };
  toggle?.addEventListener('click',()=>{
    const open = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    toggle.textContent = open ? '×' : '☰';
  });
  menu?.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
  document.addEventListener('keydown',event=>{if(event.key==='Escape'&&menu?.classList.contains('open')){closeMenu();toggle?.focus()}});
  document.addEventListener('click',event=>{if(menu?.classList.contains('open')&&!menu.contains(event.target)&&!toggle?.contains(event.target))closeMenu()});
  const reveals=[...document.querySelectorAll('.reveal')];
  if(!('IntersectionObserver' in window)){reveals.forEach(el=>el.classList.add('visible'));return}
  const observer = new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add('visible'); observer.unobserve(entry.target);}
  }),{threshold:.1});
  reveals.forEach(el=>observer.observe(el));
}

export async function getSession(){
  const client = await getSupabase();
  if(!client) return {client:null,session:null,profile:null};
  const {data:{session}} = await client.auth.getSession();
  let profile = null;
  if(session){
    const {data} = await client.from('profiles').select('*').eq('id',session.user.id).maybeSingle();
    profile = data;
  }
  return {client,session,profile};
}

initShell();
