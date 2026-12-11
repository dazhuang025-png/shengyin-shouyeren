(function(){
  var data = window.SITE_DATA || {demos:[],songs:[]};
  function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}

  var demoList = document.getElementById('demo-list');
  demoList.innerHTML = data.demos.map(function(d){
    return '<article class="card">'
      + '<h3>'+esc(d.title)+'</h3>'
      + (d.sub ? '<p class="sub">'+esc(d.sub)+'</p>' : '')
      + '<p class="scene">'+esc(d.scene)+'</p>'
      + '<p class="intro">'+esc(d.intro)+'</p>'
      + (d.audio ? '<button class="play-btn" data-audio="'+esc(d.audio)+'">▶ 試聽</button><span class="player-slot"></span>' : '<span class="audio-pending">音檔待上傳，先看歌詞</span>')
      + '<details><summary>展開歌詞</summary><p class="lyrics">'+esc(d.lyrics)+'</p></details>'
      + '</article>';
  }).join('');

  var cats = ['全部'];
  data.songs.forEach(function(s){ if(cats.indexOf(s.cat)<0) cats.push(s.cat); });
  var filters = document.getElementById('filters');
  var songList = document.getElementById('song-list');
  function renderSongs(cat){
    songList.innerHTML = data.songs
      .filter(function(s){ return cat==='全部' || s.cat===cat; })
      .map(function(s){
        return '<article class="song"><strong>'+esc(s.title)+'</strong>'
          + '<span class="cat">'+esc(s.cat)+'</span>'
          + '<details><summary>展開歌詞</summary><p class="lyrics">'+esc(s.lyrics)+'</p></details>'
          + '</article>';
      }).join('');
  }
  filters.innerHTML = cats.map(function(c,i){
    return '<button data-cat="'+esc(c)+'"'+(i===0?' class="active"':'')+'>'+esc(c)+'</button>';
  }).join('');
  filters.addEventListener('click',function(e){
    if(e.target.tagName!=='BUTTON') return;
    Array.prototype.forEach.call(filters.children,function(b){b.classList.remove('active');});
    e.target.classList.add('active');
    renderSongs(e.target.getAttribute('data-cat'));
  });
  renderSongs('全部');

  demoList.addEventListener('click',function(e){
    if(!e.target.classList.contains('play-btn')) return;
    var btn=e.target, key=btn.getAttribute('data-audio').toUpperCase();
    btn.textContent='載入中…'; btn.disabled=true;
    var s=document.createElement('script');
    s.src='audio-'+key.toLowerCase()+'.js';
    s.onload=function(){
      var slot=btn.nextElementSibling;
      slot.innerHTML='<audio controls autoplay src="data:audio/mpeg;base64,'+window['AUDIO_'+key]+'"></audio>';
      btn.remove();
    };
    s.onerror=function(){ btn.textContent='載入失敗，再試一次'; btn.disabled=false; };
    document.head.appendChild(s);
  });
})();
