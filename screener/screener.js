/* Pagina screener, codice comune a tutti i film.
   I dati di ogni film stanno nella sua pagina, nella variabile FILM. */
(function(){
const F = window.FILM;
const ARROW = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const DOWN  = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M12 4v12M6 11l6 6 6-6M5 20h14"/></svg>';
const UI = {
  it:{ kicker:'Screener riservato', watchH:'Guarda il film', bsH:'Backstage', bs:'Guarda il backstage', vfx:'Guarda il VFX breakdown',
       pw:'Il film è protetto da password.<br>Non ce l’hai? <a class="ask" href="mailto:jacopomarchini@hotmail.it?subject={S}">Scrivimi e te la mando</a>',
       pwSubj:'Password screener ', stillsH:'Fotogrammi', posterH:'Locandina', posterDl:'Scarica la locandina', posterDlH:'Locandina orizzontale', posterDlV:'Locandina verticale', kitH:'Press kit', kit:'Scarica il press kit',
       disc1:'Questo screener è riservato a selezionatori, stampa e professionisti del settore, ed è destinato esclusivamente alla visione personale.',
       disc2:'Il film non può essere scaricato, registrato, condiviso o proiettato in pubblico senza l’autorizzazione scritta di {R}.',
       rights:'Tutti i diritti riservati.',
       kickerPub:'Cortometraggio', disc2Pub:'Il film non può essere scaricato, ripubblicato o proiettato in pubblico senza l’autorizzazione scritta di {R}.' },
  en:{ kicker:'Private screener', watchH:'Watch the film', bsH:'Behind the scenes', bs:'Watch the behind the scenes', vfx:'Watch the VFX breakdown',
       pw:'The film is password protected.<br>Don’t have it? <a class="ask" href="mailto:jacopomarchini@hotmail.it?subject={S}">Write to me and I’ll send it</a>',
       pwSubj:'Screener password ', stillsH:'Stills', posterH:'Poster', posterDl:'Download the poster', posterDlH:'Landscape poster', posterDlV:'Portrait poster', kitH:'Press kit', kit:'Download the press kit',
       disc1:'This screener is intended for programmers, press and industry professionals, for private viewing only.',
       disc2:'The film may not be downloaded, recorded, shared or screened in public without written permission from {R}.',
       rights:'All rights reserved.',
       kickerPub:'Short film', disc2Pub:'The film may not be downloaded, reuploaded or screened in public without written permission from {R}.' }
};
const $ = (s, r=document) => r.querySelector(s), $$ = (s, r=document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let lang = (() => { try { const s = localStorage.getItem('jm-lang'); if (s === 'it' || s === 'en') return s; } catch(e){} return (navigator.language||'').toLowerCase().startsWith('it') ? 'it' : 'en'; })();
const other = l => l === 'it' ? 'en' : 'it';

function videoBtn(key, label){ return `<button class="btn label" data-v="${key}"><span>${esc(label)}</span>${ARROW}</button>`; }

function render(){
  const u = UI[lang];
  document.documentElement.lang = lang;
  document.title = F.title[lang] + (F.password ? ' · Screener' : ' · Jacopo Marchini');
  if (F.tone) document.documentElement.style.setProperty('--tone', F.tone);
  const credits = F.credits[lang].map(c => `<div>${c}</div>`).join('');
  const kit = F.presskit && typeof F.presskit === 'object' ? F.presskit[lang] : F.presskit;
  const keyart = F.keyart && typeof F.keyart === 'object' ? F.keyart[lang] : F.keyart;
  const keyartV = F.keyartV && typeof F.keyartV === 'object' ? F.keyartV[lang] : F.keyartV;
  const videos = F.videos.filter(v => v.vimeo);
  const subj = encodeURIComponent(u.pwSubj + F.title[lang]);
  const rightsLine = F.rights ? ` ${esc(F.title[lang])} © ${F.year} ${esc(F.rights)}. ${u.rights}` : '';
  $('#app').innerHTML = `
  <div class="hero">
    <img src="${F.poster||''}" alt="">
    <div class="in">
      <div class="kicker label">${F.password ? u.kicker : u.kickerPub}</div>
      <h1>${esc(F.title[lang])}</h1>
      ${F.title[other(lang)] !== F.title[lang] ? `<div class="alt">${esc(F.title[other(lang)])}</div>` : ''}
      <p class="logline">${esc(F.logline[lang])}</p>
      <div class="credits">${credits}</div>
    </div>
  </div>
  ${videos.length ? `<section>
    <h2 class="h2 label">${u.watchH}</h2>
    <div class="watch">${videos.map((v,i) => videoBtn('f'+i, v.label[lang])).join('')}</div>
    <div class="player" id="player"></div>
    ${F.password ? `<p class="note">${u.pw.replace('{S}', subj)}</p>` : ''}
  </section>` : ''}
  ${(F.backstage || F.vfx) ? `<section>
    <h2 class="h2 label">${u.bsH}</h2>
    <div class="watch">${F.backstage ? videoBtn('bs', u.bs) : ''}${F.vfx ? videoBtn('vfx', u.vfx) : ''}</div>
    <div class="player" id="player-bs"></div>
  </section>` : ''}
  ${F.stills.length ? `<section>
    <h2 class="h2 label">${u.stillsH}</h2>
    <div class="gallery">${F.stills.map(s => `<figure><img src="${s}" alt="${esc(F.title[lang])}" loading="lazy"></figure>`).join('')}</div>
  </section>` : ''}
  ${keyart ? `<section>
    <h2 class="h2 label">${u.posterH}</h2>
    <div class="keyart"><img src="${keyart}" alt="${esc(F.title[lang])}" loading="lazy"></div>
    ${keyartV ? `<div class="dls"><a class="btn label dl" href="${keyart}" download><span>${u.posterDlH}</span>${DOWN}</a><a class="btn label dl" href="${keyartV}" download><span>${u.posterDlV}</span>${DOWN}</a></div>`
      : `<a class="btn label dl" href="${keyart}" download><span>${u.posterDl}</span>${DOWN}</a>`}
  </section>` : ''}
  ${kit ? `<section>
    <h2 class="h2 label">${u.kitH}</h2>
    <a class="btn label" href="${kit}" download><span>${u.kit}</span>${DOWN}</a>
  </section>` : ''}
  <footer><div class="disc">${F.password ? `<p>${u.disc1}</p>` : ''}<p>${(F.password ? u.disc2 : u.disc2Pub).replace('{R}', esc(F.rights || 'Jacopo Marchini'))}${rightsLine}</p></div></footer>`;
  $$('.lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === lang));
}

function play(btn){
  const key = btn.dataset.v;
  const isBs = key === 'bs' || key === 'vfx';
  const id = key === 'bs' ? F.backstage : key === 'vfx' ? F.vfx : F.videos[+key.slice(1)].vimeo;
  const p = $(isBs ? '#player-bs' : '#player');
  $$(isBs ? '[data-v="bs"],[data-v="vfx"]' : '[data-v^="f"]').forEach(x => x.setAttribute('aria-pressed', x === btn));
  const src = /^\d+$/.test(id) ? `https://player.vimeo.com/video/${id}?autoplay=1&title=0&byline=0&portrait=0&dnt=1`
                               : `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`;
  p.innerHTML = `<iframe src="${src}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen title="${esc(F.title[lang])}"></iframe>`;
  p.classList.add('on');
  p.scrollIntoView({behavior:'smooth', block:'center'});
}

document.addEventListener('click', e => {
  const l = e.target.closest('.lang button');
  if (l) { lang = l.dataset.l; try { localStorage.setItem('jm-lang', lang); } catch(err){} render(); return; }
  const v = e.target.closest('[data-v]');
  if (v) { play(v); return; }
  const im = e.target.closest('.gallery img, .keyart img');
  if (im) { $('#lb img').src = im.src; $('#lb').classList.add('on'); return; }
  if (e.target.closest('#lb')) $('#lb').classList.remove('on');
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') $('#lb').classList.remove('on'); });
render();
})();
