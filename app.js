
const D=window.SITE_DATA;
const esc=s=>String(s||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let current=null;
function fmt(t){if(!isFinite(t))return'--:--';t=Math.floor(t);return String(Math.floor(t/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0')}
const demos=D.demos.filter(d=>d.audio);
document.getElementById('demo-list').innerHTML=demos.map((d,i)=>`
<article class="song-card"><div>
<div class="card-meta">${esc(d.scene)}</div>
<h3 class="card-title">${esc(d.title)}</h3>
${d.sub?`<div class="card-sub">${esc(d.sub)}</div>`:''}
<p class="card-desc">${esc(d.intro)}</p></div>
<div><div class="card-actions">
<button class="btn-text play" data-i="${i}">▶ 試聽音軌</button>
<button class="btn-text secondary lyric-btn">▸ 展開歌詞</button></div>
<div class="audio-bar"><span class="state">載入中</span><div class="progress-track"><div class="progress-fill" style="width:0%"></div></div><span class="time">--:--</span></div>
<div class="lyric-drawer">${esc(d.lyrics)}</div>
</div></article>`).join('');
document.querySelectorAll('.lyric-btn').forEach(b=>b.onclick=()=>{const dr=b.closest('.song-card').querySelector('.lyric-drawer');b.textContent=dr.classList.toggle('open')?'▾ 收起歌詞':'▸ 展開歌詞'});
document.querySelectorAll('.play').forEach(btn=>btn.onclick=()=>{
 const d=demos[+btn.dataset.i],card=btn.closest('.song-card'),bar=card.querySelector('.audio-bar');
 if(current&&current.btn===btn){if(current.audio.paused){current.audio.play();btn.textContent='❚❚ 暫停試聽'}else{current.audio.pause();btn.textContent='▶ 試聽音軌'}return}
 if(current){current.audio.pause();current.btn.textContent='▶ 試聽音軌';current.bar.classList.remove('open')}
 bar.classList.add('open');btn.textContent='❚❚ 暫停試聽';
 const start=()=>{const a=new Audio('data:audio/mpeg;base64,'+window['AUDIO_'+d.audio.toUpperCase()]);
  current={audio:a,btn,bar};
  const fill=bar.querySelector('.progress-fill'),time=bar.querySelector('.time'),state=bar.querySelector('.state');
  a.ontimeupdate=()=>{fill.style.width=(a.duration?a.currentTime/a.duration*100:0)+'%';time.textContent=fmt(a.currentTime)+' / '+fmt(a.duration)};
  a.onplay=()=>state.textContent='試聽中';a.onpause=()=>state.textContent='已暫停';
  a.onended=()=>{btn.textContent='▶ 試聽音軌';state.textContent='試聽結束'};
  bar.querySelector('.progress-track').onclick=e=>{const r=e.currentTarget.getBoundingClientRect();if(a.duration)a.currentTime=a.duration*(e.clientX-r.left)/r.width};
  a.play()};
 if(window['AUDIO_'+d.audio.toUpperCase()])start();
 else{const s=document.createElement('script');s.src='audio-'+d.audio+'.js';s.onload=start;s.onerror=()=>{bar.querySelector('.state').textContent='音檔載入失敗'};document.head.appendChild(s)}
});
const cats=['全部',...new Set(D.songs.map(s=>s.cat))];
document.getElementById('filter-bar').innerHTML=cats.map((c,i)=>`<button class="filter-btn${i?'':' active'}" data-cat="${esc(c)}">${esc(c)}</button>`).join('');
function renderSongs(cat){
 document.getElementById('archive-list').innerHTML=D.songs.map((s,i)=>({s,i})).filter(({s})=>cat==='全部'||s.cat===cat).map(({s,i})=>`
 <div class="archive-item"><div class="archive-row"><div class="archive-left"><span class="archive-num">${String(i+1).padStart(2,'0')}</span><span class="archive-title">${esc(s.title)}</span></div><span class="archive-cat">${esc(s.cat)}</span></div>
 <div class="lyric-drawer">${esc(s.lyrics)}</div></div>`).join('');
 document.querySelectorAll('.archive-row').forEach(r=>r.onclick=()=>r.nextElementSibling.classList.toggle('open'));
}
renderSongs('全部');
document.querySelectorAll('.filter-btn').forEach(b=>b.onclick=()=>{document.querySelectorAll('.filter-btn').forEach(x=>x.classList.remove('active'));b.classList.add('active');renderSongs(b.dataset.cat)});
