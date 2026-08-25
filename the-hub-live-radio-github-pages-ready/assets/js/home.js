import { CONFIG, getSupabase, escapeHTML, readingTime, formatDate, toast } from './core.js';
import { YOUR_ENTRY_FALLBACK } from './yourentry-fallback.js';

const djs = [
  ['DJ MC Freddie Supreme','freddie-supreme.jpg'],['DJ Touch','dj-touch.jpg'],['DJ Dreadguy Gadget','dreadguy-gadget.jpg'],['FIIGS Podcast','fiigs.jpg'],['Da Sweetnezz','da-sweetnezz.jpg'],['Lady D','lady-d.jpg'],['DJ Mr Blue','dj-mr-blue.jpg'],['DJ Jaidakiss','dj-jaidakiss.jpg'],['DJ Cocobean','dj-cocobean.jpg'],['DJ Dansome','dj-dansome.jpg'],['Ashley James','ashley-james.jpg'],['DJ Spider','dj-spider.jpg'],['Frisky DJ','dj-frisky.jpg']
].map(([title,file],i)=>({id:`local-${i}`,title,image_url:`assets/images/djs/${file}`,sort_order:i,is_active:true}));

const replayFallback = [
  ['DJ JaidaKiss — recent session','1 hr 59 min','Watch the full show','https://kick.com/thehubliveradio/videos/01a014f6-0698-7665-8166-4c78df48f811','assets/images/djs/dj-jaidakiss.jpg'],
  ['DJ Mr Blue — recent session','1 hr 52 min','Watch the full show','https://kick.com/thehubliveradio/videos/01a0148e-28c0-7ed1-a6b1-5d7fed89ec3e','assets/images/djs/dj-mr-blue.jpg'],
  ['DJ DanSome — recent session','1 hr 41 min','Watch the full show','https://kick.com/thehubliveradio/videos/01a011cd-f750-77c3-9d6b-251920cad5b1','assets/images/djs/dj-dansome.jpg'],
  ['Dreadguy Gadget — recent session','1 hr 45 min','Watch the full show','https://kick.com/thehubliveradio/videos/01a0115c-74b8-7d42-96a7-64dab8e30e6f','assets/images/djs/dreadguy-gadget.jpg']
].map((x,i)=>({title:x[0],duration:x[1],meta:x[2],url:x[3],thumbnail_url:x[4],sort_order:i,is_active:true}));

const archiveFallback = [
  ['Aug 12th - DJ JaidaKiss','https://www.mixcloud.com/TheHubLiveRadio/the-hub-live-radio-20260812-171456/','https://thumbnailer.mixcloud.com/unsafe/600x600/extaudio/b/c/c/0/aa3c-3137-44ff-a170-79150de521cf','1:45:20'],
  ['Aug 10th - djmrblue','https://www.mixcloud.com/TheHubLiveRadio/the-hub-live-radio-20260811-211656/','https://thumbnailer.mixcloud.com/unsafe/600x600/extaudio/4/e/e/e/f52b-c626-407f-b1f4-e4cdeb9cd8d3','1:43:20'],
  ['Aug 11th - DJ DanSome','https://www.mixcloud.com/TheHubLiveRadio/the-hub-live-radio-20260811-191618/','https://thumbnailer.mixcloud.com/unsafe/600x600/extaudio/4/3/f/c/f906-dc95-4f6f-b623-ebe6f2ffefe8','1:44:10'],
  ['Aug 10th - Reggaematical Style','https://www.mixcloud.com/TheHubLiveRadio/the-hub-live-radio-20260811-130402/','https://thumbnailer.mixcloud.com/unsafe/600x600/extaudio/e/4/6/3/d6e4-c0cb-4c3d-850a-87380245d966','1:56:20'],
  ['Aug 10th - DJ Temi','https://www.mixcloud.com/TheHubLiveRadio/the-hub-live-radio-20260811-112717/','https://thumbnailer.mixcloud.com/unsafe/600x600/extaudio/4/9/0/6/5de2-0063-40ec-9c28-3084625587a8','1:24:40'],
  ['Aug 9th - DJ Decos Pt 2','https://www.mixcloud.com/TheHubLiveRadio/the-hub-live-radio-20260809-172112/','https://thumbnailer.mixcloud.com/unsafe/600x600/extaudio/c/4/d/8/79bc-4ca6-4dbc-9358-f3240206f70b','1:38:30']
].map(([title,url,image_url,duration])=>({title,url,image_url,duration}));

const videos = [
  ['Ashley James piano sing-along','assets/video/ashley-james-medley.mp4','assets/captions/ashley-james-medley.vtt','Piano performance and singing from The Hub studio.'],
  ['Bongos and saxophones for house bangers','assets/video/bongos-sax-house.mp4','assets/captions/bongos-sax-house.vtt','House music performance featuring live bongos and saxophone.'],
  ['Why studio monitors matter','assets/video/studio-monitors.mp4','assets/captions/studio-monitors.vtt','Spoken studio feature about why monitor speakers matter.'],
  ["Pete Rock's journey to hip-hop legend",'assets/video/pete-rock.mp4','assets/captions/pete-rock.vtt',"Spoken feature about Pete Rock's journey and influence on hip-hop."]
].map(([title,url,captions,summary],i)=>({title,url,captions,summary,sort_order:i,is_active:true}));

const sampleArticles = [
  {id:'sample-1',category:'Music',genre:'House',title:'The people keeping London dancefloors connected',standfirst:'A closer look at the selectors, dancers and organisers building community through music.',content:'',published_at:new Date().toISOString(),profiles:{display_name:'The Hub Team'}},
  {id:'sample-2',category:'Events',genre:'Live Music',title:'How to make a local event feel welcoming',standfirst:'Small choices can turn a night out into a genuine community space.',content:'',published_at:new Date().toISOString(),profiles:{display_name:'The Hub Team'}},
  {id:'sample-3',category:'Music',genre:'DnB',title:'New sounds moving through East London',standfirst:'From jungle roots to future-facing bass music, the city keeps evolving.',content:'',published_at:new Date().toISOString(),profiles:{display_name:'The Hub Team'}}
];

const nextShow = {title:'Schedule updates on Instagram',time:'Follow us for the next live show',genre:''};

function djUrl(item){
  const params=new URLSearchParams({name:item.title});
  if(item.id && !String(item.id).startsWith('local-')) params.set('id',item.id);
  return `dj.html?${params}`;
}

function renderDjs(items){
  document.querySelector('#djRail').innerHTML=items.slice(0,6).map(x=>`<a class="flyer-card" href="${djUrl(x)}" aria-label="View ${escapeHTML(x.title)} profile"><img src="${escapeHTML(x.image_url)}" alt="${escapeHTML(x.title)} show flyer" loading="lazy"><div class="card-copy"><span class="tag">Resident profile</span><h3 style="margin-top:10px">${escapeHTML(x.title)}</h3></div></a>`).join('');
}

function renderVideos(items){
  document.querySelector('#videoGrid').innerHTML=items.slice(0,2).map(x=>`<article class="video-card"><video controls playsinline preload="none" aria-label="${escapeHTML(x.title)}" src="${escapeHTML(x.url)}">${x.captions?`<track kind="captions" src="${escapeHTML(x.captions)}" srclang="en" label="English">`:''}</video><h3>${escapeHTML(x.title)}</h3><p class="video-summary">${escapeHTML(x.summary||'Video from The Hub Live Radio studio.')}</p></article>`).join('');
}

function renderReplays(items){
  document.querySelector('#replayRail').innerHTML=items.slice(0,4).map((x,i)=>`<a class="replay-card" href="${escapeHTML(x.url)}" target="_blank" rel="noopener"><div class="replay-number">0${i+1}</div><div class="replay-copy"><div class="play-circle">▶</div><div><small>${escapeHTML(x.duration||'Full show')} · ${escapeHTML(x.meta||'Watch on Kick')}</small><h3>${escapeHTML(x.title)}</h3></div></div></a>`).join('');
}

function renderArchive(items){
  document.querySelector('#mixcloudArchive').innerHTML=items.slice(0,6).map(x=>`<a class="archive-card" href="${escapeHTML(x.url)}" target="_blank" rel="noopener"><img src="${escapeHTML(x.image_url)}" alt="${escapeHTML(x.title)} cover artwork" loading="lazy"><div class="copy"><span class="tag">Mixcloud</span><h3>${escapeHTML(x.title)}</h3><small>${escapeHTML(x.duration||'Listen to the full show')} · Play archive ↗</small></div></a>`).join('');
}

function futureEvents(items){
  const startOfToday=new Date();startOfToday.setHours(0,0,0,0);
  return items.filter(item=>!item.event_date||new Date(`${item.event_date}T23:59:59`)>=startOfToday);
}

function renderYourEntry(items){
  const rail=document.querySelector('#eventPreview');
  const upcoming=futureEvents(items).slice(0,6);
  rail.innerHTML=upcoming.map(e=>`<a class="event-card source-card" href="${escapeHTML(e.ticket_url)}" target="_blank" rel="noopener"><div class="event-image"><img src="${escapeHTML(e.flyer_url)}" alt="${escapeHTML(e.title)} event flyer" loading="lazy"><span class="source-chip">Your Entry</span></div><div class="card-copy"><span class="tag">${e.event_date?formatDate(e.event_date):escapeHTML(e.date_text||'Date coming soon')}</span><h3>${escapeHTML(e.title)}</h3>${e.venue?`<p class="muted">${escapeHTML(e.venue)}</p>`:''}<b class="event-cta">View event ↗</b></div></a>`).join('')||`<div class="empty event-feed-empty"><h3>See what’s happening</h3><p>There are no upcoming saved listings. Open our ticket partner for the latest events.</p><a class="btn sun" href="https://www.yourentry.co.uk/explore" target="_blank" rel="noopener">Browse Your Entry ↗</a></div>`;
}

function renderLife(items){
  const section=document.querySelector('#life'),gallery=document.querySelector('#lifeGallery');
  const visible=items.filter(item=>item.flyer_url).slice(0,6);
  if(!visible.length){section.hidden=true;gallery.innerHTML='';return}
  section.hidden=false;
  gallery.innerHTML=visible.map((e,i)=>{const content=`<img src="${escapeHTML(e.flyer_url)}" alt="${escapeHTML(e.title)}" loading="lazy"><div class="life-copy"><span>${e.event_date?formatDate(e.event_date):'Hub life'}</span><h3>${escapeHTML(e.title)}</h3>${e.venue?`<p>${escapeHTML(e.venue)}</p>`:''}</div>`;return e.ticket_url?`<a class="life-card life-${i+1}" href="${escapeHTML(e.ticket_url)}" target="_blank" rel="noopener">${content}</a>`:`<article class="life-card life-${i+1}">${content}</article>`}).join('');
}

function articleCard(a){
  const image=a.image_url?`<div class="image"><img src="${escapeHTML(a.image_url)}" alt="Featured image for ${escapeHTML(a.title)}"></div>`:'';
  return `<a class="article-card${image?' has-image':''}" href="article.html?id=${encodeURIComponent(a.id)}">${image}<div class="copy"><span class="tag">${escapeHTML(a.category)} · ${escapeHTML(a.genre)}</span><h3>${escapeHTML(a.title)}</h3><p>${escapeHTML(a.standfirst)}</p><div class="meta">By ${escapeHTML(a.profiles?.display_name||'The Hub Team')} · ${readingTime(a.content||a.standfirst)} min read</div></div></a>`;
}

function applyNextShow(settings={}){
  nextShow.title=settings.next_show_title||nextShow.title;
  nextShow.time=settings.next_show_time||nextShow.time;
  nextShow.genre=settings.next_show_genre||nextShow.genre;
  document.querySelector('#nowNextShow').textContent=nextShow.title;
  document.querySelector('#nowNextTime').textContent=[nextShow.time,nextShow.genre].filter(Boolean).join(' · ');
}

const LIVE_CHANNEL='thehubliveradio';

function setLiveState(state){
  const isLive=state==='live',isOffline=state==='offline';
  const heroStatus=document.querySelector('#nowStatus'),badge=document.querySelector('#liveBadge');
  const heroFrame=document.querySelector('#heroStreamPlayer'),fallbackVideo=document.querySelector('#heroFallbackVideo');
  const mediaLabel=document.querySelector('#heroMediaLabel');
  heroStatus.classList.remove('checking','live','offline');
  badge.classList.remove('checking','live','offline');
  heroStatus.classList.add(isLive?'live':isOffline?'offline':'checking');
  badge.classList.add(isLive?'live':isOffline?'offline':'checking');
  heroStatus.querySelector('span').textContent=isLive?'Live now':isOffline?'Off air':'Channel status unavailable';
  badge.querySelector('span').textContent=isLive?'LIVE NOW':isOffline?'OFF AIR · LISTEN BACK':'OPEN LIVE PLAYER';
  document.querySelector('#nowShowTitle').textContent='The Hub Live Radio';
  document.querySelector('#nowShowMeta').textContent=isLive?'Broadcasting live from The Hub.':isOffline?'Studio highlights now. Recent full shows are ready below.':'Studio highlights are playing while the live status reconnects.';
  document.querySelector('#livePlayerTitle').textContent='The Hub Live Radio';

  if(isLive){
    const parent=window.location.hostname||'localhost';
    const params=new URLSearchParams({channel:LIVE_CHANNEL,parent,autoplay:'true',muted:'true'});
    if(!heroFrame.src)heroFrame.src=`https://player.twitch.tv/?${params}`;
    heroFrame.hidden=false;
    fallbackVideo.hidden=true;
    fallbackVideo.pause();
    mediaLabel.textContent='Live now';
  }else{
    heroFrame.hidden=true;
    heroFrame.removeAttribute('src');
    fallbackVideo.hidden=false;
    mediaLabel.textContent='Inside The Hub';
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches)fallbackVideo.play().catch(()=>{});
  }
}

function loadLivePlayerApi(){
  if(window.Twitch?.Player)return Promise.resolve(window.Twitch);
  return new Promise((resolve,reject)=>{
    const existing=document.querySelector('script[data-live-player-api]');
    if(existing){existing.addEventListener('load',()=>resolve(window.Twitch),{once:true});existing.addEventListener('error',reject,{once:true});return}
    const script=document.createElement('script');
    script.src='https://player.twitch.tv/js/embed/v1.js';
    script.dataset.livePlayerApi='';
    script.addEventListener('load',()=>resolve(window.Twitch),{once:true});
    script.addEventListener('error',reject,{once:true});
    document.head.append(script);
  });
}

function mountBasicLivePlayer(shell){
  const parent=window.location.hostname||'localhost';
  const params=new URLSearchParams({channel:LIVE_CHANNEL,parent,autoplay:'true',muted:'true'});
  const frame=document.createElement('iframe');
  frame.src=`https://player.twitch.tv/?${params}`;
  frame.title='The Hub Live Radio live stream';
  frame.allow='autoplay; fullscreen';
  frame.allowFullscreen=true;
  frame.referrerPolicy='strict-origin-when-cross-origin';
  shell.replaceChildren(frame);
}

async function mountLiveVideoPlayer(){
  const shell=document.querySelector('#liveVideoPlayer');
  if(!shell)return;
  let stateKnown=false;
  const markLive=()=>{stateKnown=true;setLiveState('live')};
  const markOffline=()=>{stateKnown=true;setLiveState('offline')};
  const statusTimeout=setTimeout(()=>{if(!stateKnown)setLiveState('unknown')},9000);
  try{
    const playerApi=await loadLivePlayerApi();
    const player=new playerApi.Player(shell.id,{width:'100%',height:'100%',channel:LIVE_CHANNEL,parent:[window.location.hostname||'localhost'],autoplay:true,muted:true});
    player.addEventListener(playerApi.Player.ONLINE,markLive);
    player.addEventListener(playerApi.Player.PLAYING,markLive);
    player.addEventListener(playerApi.Player.OFFLINE,markOffline);
    player.addEventListener(playerApi.Player.ENDED,markOffline);
    player.addEventListener(playerApi.Player.READY,()=>player.setMuted(true));
  }catch{
    clearTimeout(statusTimeout);
    setLiveState('unknown');
    mountBasicLivePlayer(shell);
  }
}

mountLiveVideoPlayer();renderDjs(djs);renderVideos(videos);renderReplays(replayFallback);renderArchive(archiveFallback);renderYourEntry(YOUR_ENTRY_FALLBACK);renderLife([]);applyNextShow();
document.querySelector('#articlePreview').innerHTML=sampleArticles.slice(0,1).map(articleCard).join('');

const eventRail=document.querySelector('#eventPreview'),pauseButton=document.querySelector('[data-event-pause]');
let eventTimer,manualPause=false;
const stopEventRoll=()=>clearInterval(eventTimer);
const startEventRoll=()=>{stopEventRoll();if(manualPause||document.hidden||matchMedia('(prefers-reduced-motion: reduce)').matches)return;eventTimer=setInterval(()=>{const atEnd=eventRail.scrollLeft+eventRail.clientWidth>=eventRail.scrollWidth-12;eventRail.scrollTo({left:atEnd?0:eventRail.scrollLeft+Math.min(360,eventRail.clientWidth*.82),behavior:'smooth'})},5500)};
document.querySelector('[data-event-prev]')?.addEventListener('click',()=>eventRail.scrollBy({left:-eventRail.clientWidth*.82,behavior:'smooth'}));
document.querySelector('[data-event-next]')?.addEventListener('click',()=>eventRail.scrollBy({left:eventRail.clientWidth*.82,behavior:'smooth'}));
pauseButton?.addEventListener('click',()=>{manualPause=!manualPause;pauseButton.setAttribute('aria-pressed',String(manualPause));pauseButton.textContent=manualPause?'Resume':'Pause';manualPause?stopEventRoll():startEventRoll()});
eventRail.addEventListener('mouseenter',stopEventRoll);eventRail.addEventListener('mouseleave',startEventRoll);eventRail.addEventListener('focusin',stopEventRoll);eventRail.addEventListener('focusout',startEventRoll);eventRail.addEventListener('pointerdown',stopEventRoll);eventRail.addEventListener('pointerup',startEventRoll);
document.addEventListener('visibilitychange',()=>document.hidden?stopEventRoll():startEventRoll());startEventRoll();

document.querySelector('[data-chat-toggle]')?.addEventListener('click',event=>{const chat=document.querySelector('#liveChat'),open=chat.classList.toggle('open');event.currentTarget.setAttribute('aria-expanded',String(open));event.currentTarget.textContent=open?'Close live chat':'Open live chat'});
if(matchMedia('(prefers-reduced-motion: reduce)').matches)document.querySelector('.hero-live-media video')?.pause();

function markSavedListings(){
  const status=document.querySelector('.carousel-controls span');
  if(status)status.innerHTML='<i></i> Latest saved listings';
}

async function loadLiveData(){
  const client=await getSupabase();if(!client)return;
  const [djRes,videoRes,replayRes,eventRes,articleRes,settingRes]=await Promise.all([
    client.from('dj_flyers').select('*').eq('is_active',true).order('sort_order'),client.from('media_items').select('*').eq('type','video').eq('is_active',true).order('sort_order'),client.from('media_items').select('*').eq('type','kick_replay').eq('is_active',true).order('sort_order'),client.from('events').select('*').eq('is_active',true).order('event_date',{ascending:false}).limit(8),client.from('articles').select('*,profiles(display_name,avatar_url)').eq('status','published').order('published_at',{ascending:false}).limit(1),client.from('site_settings').select('key,value').in('key',['live_audio_url','next_show_title','next_show_time','next_show_genre'])
  ]);
  if(djRes.data?.length)renderDjs(djRes.data);if(videoRes.data?.length)renderVideos(videoRes.data.map(x=>({...x,url:x.media_url,captions:'',summary:x.description})));if(replayRes.data?.length)renderReplays(replayRes.data.map(x=>({...x,url:x.link_url,meta:x.description})));if(eventRes.data?.length)renderLife(eventRes.data);if(articleRes.data?.length)document.querySelector('#articlePreview').innerHTML=articleRes.data.map(articleCard).join('');
  const settings=Object.fromEntries((settingRes.data||[]).map(item=>[item.key,item.value]));if(settings.live_audio_url)setAudio(settings.live_audio_url);applyNextShow(settings);
}

const audio=document.querySelector('#liveAudio'),toggle=document.querySelector('#audioToggle');
function setAudio(url){audio.src=url;document.querySelector('#listenLink').href=url;document.querySelector('#stickyListen').href=url;document.querySelector('#stickyListen').textContent='Listen live';document.querySelector('#heroListenLink').href=url;document.querySelector('#heroListenLink').target='_blank';document.querySelector('#heroListenLink').rel='noopener'}
toggle.addEventListener('click',async()=>{if(!audio.src){window.open(CONFIG.legacyPlayerUrl,'_blank','noopener');return}try{if(audio.paused){await audio.play();toggle.textContent='Ⅱ';toggle.setAttribute('aria-label','Pause live audio');toggle.setAttribute('aria-pressed','true');document.querySelector('#audioStatus').textContent='Playing live'}else{audio.pause();toggle.textContent='▶';toggle.setAttribute('aria-label','Play live audio');toggle.setAttribute('aria-pressed','false');document.querySelector('#audioStatus').textContent='Paused'}}catch{toast('The live feed could not start. Opening the main player instead.','error');window.open(CONFIG.legacyPlayerUrl,'_blank','noopener')}});
document.querySelector('#stickyClose')?.addEventListener('click',()=>{document.querySelector('#stickyPlayer').hidden=true;sessionStorage.setItem('hub-player-hidden','1')});if(sessionStorage.getItem('hub-player-hidden')==='1')document.querySelector('#stickyPlayer').hidden=true;

markSavedListings();loadLiveData().catch(console.error);
