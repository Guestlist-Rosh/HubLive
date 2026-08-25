import { escapeHTML,formatDate } from './core.js';
import { YOUR_ENTRY_FALLBACK } from './yourentry-fallback.js';
let all=YOUR_ENTRY_FALLBACK;
function render(mode='upcoming'){
  const today=new Date().toISOString().slice(0,10), items=mode==='upcoming'?all.filter(x=>!x.event_date||x.event_date>=today):all;
  document.querySelector('#eventGrid').innerHTML=items.length?items.map(e=>`<a class="event-card source-card" href="${escapeHTML(e.ticket_url)}" target="_blank" rel="noopener"><div class="event-image"><img src="${escapeHTML(e.flyer_url)}" alt="${escapeHTML(e.title)} event flyer" loading="lazy"><span class="source-chip">Your Entry</span></div><div class="card-copy"><span class="tag">${e.event_date?formatDate(e.event_date):'Date coming soon'}</span><h3>${escapeHTML(e.title)}</h3>${e.venue?`<p class="muted">${escapeHTML(e.venue)}</p>`:''}<b class="event-cta">View event ↗</b></div></a>`).join(''):`<div class="empty" style="grid-column:1/-1"><h3>Fresh listings are on their way</h3><p>Your Entry could not be reached just now. Open their event page directly to keep browsing.</p><a class="btn primary" style="margin-top:18px" href="https://www.yourentry.co.uk/explore" target="_blank" rel="noopener">Visit Your Entry ↗</a></div>`;
}
document.querySelectorAll('[data-event-filter]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-event-filter]').forEach(x=>x.classList.remove('active'));b.classList.add('active');render(b.dataset.eventFilter)}));
render();
document.querySelector('#eventStatus').textContent=`${all.length} saved listings`;
