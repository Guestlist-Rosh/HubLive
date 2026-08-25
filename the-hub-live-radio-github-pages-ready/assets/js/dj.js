import { getSupabase, escapeHTML } from './core.js';

const fallback = [
  ['DJ MC Freddie Supreme','freddie-supreme.jpg'],['DJ Touch','dj-touch.jpg'],['DJ Dreadguy Gadget','dreadguy-gadget.jpg'],['FIIGS Podcast','fiigs.jpg'],['Da Sweetnezz','da-sweetnezz.jpg'],['Lady D','lady-d.jpg'],['DJ Mr Blue','dj-mr-blue.jpg'],['DJ Jaidakiss','dj-jaidakiss.jpg'],['DJ Cocobean','dj-cocobean.jpg'],['DJ Dansome','dj-dansome.jpg'],['Ashley James','ashley-james.jpg'],['DJ Spider','dj-spider.jpg'],['Frisky DJ','dj-frisky.jpg']
].map(([title,file])=>({title,image_url:`assets/images/djs/${file}`,bio:`${title} is part of The Hub Live Radio resident family. Check back for their full profile, show details and latest updates.`,profile_news:'New resident updates will appear here.'}));

function render(dj){
  document.title=`${dj.title} — The Hub Live Radio`;
  const image=dj.profile_image_url||dj.image_url;
  const social=[dj.mixcloud_url&&['Mixcloud',dj.mixcloud_url],dj.instagram_url&&['Instagram',dj.instagram_url]].filter(Boolean);
  document.querySelector('#djProfile').innerHTML=`
    <section class="dj-profile-hero"><div class="container dj-profile-grid reveal visible"><div class="dj-profile-art"><img src="${escapeHTML(image)}" alt="${escapeHTML(dj.title)}"></div><div class="dj-profile-copy"><p class="kicker">The Hub Live Radio resident</p><h1>${escapeHTML(dj.title)}</h1><p class="lead">${escapeHTML(dj.bio||'Resident profile details are coming soon.')}</p><div class="dj-profile-links"><a class="btn primary" href="index.html#live">Watch live</a>${social.map(([label,url])=>`<a class="btn" href="${escapeHTML(url)}" target="_blank" rel="noopener">${label} ↗</a>`).join('')}</div></div></div></section>
    <section class="section"><div class="container"><div class="section-head"><div><p class="kicker">On the show</p><h2>Flyer & latest update</h2></div><a class="btn" href="index.html#djs">← All residents</a></div><div class="dj-profile-grid"><div class="dj-profile-art"><img src="${escapeHTML(dj.image_url)}" alt="${escapeHTML(dj.title)} show flyer"></div><article class="resident-update"><span class="tag">Resident news</span><h3 style="margin:14px 0">Latest from ${escapeHTML(dj.title)}</h3><p>${escapeHTML(dj.profile_news||'New resident updates will appear here.')}</p>${dj.update_image_url?`<img src="${escapeHTML(dj.update_image_url)}" alt="Latest update from ${escapeHTML(dj.title)}">`:''}</article></div></div></section>`;
}

async function load(){
  const params=new URLSearchParams(location.search), id=params.get('id'), name=params.get('name')||'';
  let dj=null;
  const client=await getSupabase();
  if(client){
    const query=id?client.from('dj_flyers').select('*').eq('id',id):client.from('dj_flyers').select('*').eq('title',name);
    const {data}=await query.maybeSingle(); dj=data;
  }
  if(!dj) dj=fallback.find(x=>x.title.toLowerCase()===name.toLowerCase())||fallback[0];
  render(dj);
}
load().catch(()=>render(fallback[0]));
