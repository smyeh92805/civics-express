/* 皇家大衛公民速通站：頁面引擎 */
const $=s=>document.querySelector(s), app=$('#app'); let ROUTE=location.hash.replace(/^#/,''); let PLAYER=null;
const KEY='rdciv-v1'; const load=()=>{ try{ return JSON.parse(localStorage.getItem(KEY)||'{}'); }catch(e){ return {}; } }; const save=o=>{ try{ localStorage.setItem(KEY,JSON.stringify(o)); }catch(e){} };
let VER=(()=>{ try{ const v=localStorage.getItem('rdciv-ver'); return VERS[v]?v:'all'; }catch(e){ return 'all'; } })(); let SEQ=seqOf(VER);
function setVer(v){ VER=v; SEQ=seqOf(v); try{ localStorage.setItem('rdciv-ver',v); }catch(e){} render(); }
const ent=id=>SEQ.find(e=>e.id===id)||{id,label:'',lesson:'',book:(CH.find(c=>c.id===id)||{}).book};
function go(r){ if(PLAYER){ PLAYER.kill(); PLAYER=null; } ROUTE=r; try{ history.replaceState(null,'','#'+r); }catch(e){ try{ location.hash=r; }catch(_){} } render(); window.scrollTo(0,0); }
function toast(t){ const el=$('#toast'); el.textContent=t; el.classList.add('show'); clearTimeout(toast.t); toast.t=setTimeout(()=>el.classList.remove('show'),2400); }
function confetti(){ const cs=['#d9a52a','#f07a1c','#1f3f8f','#2e8b57','#e8467c']; for(let i=0;i<60;i++){ const d=document.createElement('div'); d.className='confetti'; d.style.left=Math.random()*100+'vw'; d.style.background=cs[i%5]; d.style.animationDuration=(1.6+Math.random()*1.8)+'s'; document.body.appendChild(d); setTimeout(()=>d.remove(),3600); } }
const figHtml=f=>typeof f==='string'?f:((f.map||f.plain)?mapFig(f):f.svg);
const visSet=(fig,i)=>fig&&fig.vis?fig.vis[i]:Array.from({length:i+1},(_,k)=>k);
function applyScene(root,fig,i,anim){ const cur=visSet(fig,i), prev=i>0?visSet(fig,i-1):[]; root.querySelectorAll('.L').forEach(el=>{ const l=+el.dataset.l, on=cur.includes(l); el.classList.toggle('new',!!anim&&on&&!prev.includes(l)); el.classList.toggle('on',on); }); }
const bookOf=c=>{ const e=SEQ.find(x=>x.id===c.id); return BOOKS.find(b=>b.id===((e&&e.book)||c.book)); };

function home(){ const pr=load(); const nq=CH.reduce((a,c)=>a+c.qs.length+(EX[c.id]?EX[c.id].mc.length+EX[c.id].fill.length:0),0), nf=CH.reduce((a,c)=>a+1+(c.figs?c.figs.length:0)+(c.tl?1:0),0);
  const fl=[['⚖️','62%','58%',44,0],['🗳️','70%','8%',38,.8],['🏛️','76%','66%',42,1.6],['💰','84%','12%',38,.4],['🌏','90%','52%',38,1.2],['人權','60%','10%',22,2],['民主','78%','38%',22,.6],['法治','88%','34%',22,1.4]];
  const V=VERS[VER];
  let h=`<section class="card hero">${fl.map(f=>`<span class="float" style="left:${f[1]};top:${f[2]};font-size:${f[3]}px;animation-delay:${f[4]}s;color:#ffe9a8">${f[0]}</span>`).join('')}
    <div class="ctl"><div class="en">Royal David Civics Express</div><h1>公民，就是教你在社會裡好好生活的說明書</h1>
    <p>完全沒基礎也不怕！每一章都有<b>白話重點</b>、<b>動畫小影片</b>、<b>精確流程圖解</b>、<b>記憶翻卡</b>和可下載的 <b>PDF 考卷</b>，自己看就能懂：人權、家庭、民主政治、法律、經濟、全球化一次打通。</p>
    <div class="jump">${BOOKS.map(b=>`<button style="background:${b.color}" onclick="document.getElementById('bk-${b.id}').scrollIntoView({behavior:'smooth'})">${b.emo} ${b.name}</button>`).join('')}</div></div></section>
  <section class="card"><div class="verbar"><b style="color:var(--navy);font-size:19px">📚 我的課本是：</b><div class="seg">${Object.keys(VERS).map(k=>`<button class="${k===VER?'on':''}" onclick="setVer('${k}')">${VERS[k].name}</button>`).join('')}</div></div>
    <p class="muted" style="text-align:center;margin:8px 0 0">選好版本後，下面的章節會照你課本的課次排列，段考範圍一找就到。</p></section>
  <section class="card"><div class="stats">
    <div class="stat"><div class="n">${CH.length}</div><div class="l">章節（國一～國三）</div></div>
    <div class="stat o"><div class="n">${CH.length}</div><div class="l">動畫小影片</div></div>
    <div class="stat"><div class="n">${nf}</div><div class="l">原創圖解</div></div>
    <div class="stat o"><div class="n">${nq}</div><div class="l">練習與考卷題目</div></div>
    <div class="stat"><div class="n">${CH.length*4}</div><div class="l">份 PDF 考卷</div></div></div>
    <h2 class="sec" style="margin-top:18px">怎麼用這個網站？（照順序做，不用老師也學得會）</h2>
    <div class="how"><div><b>📖</b>① 重點速讀<br><span class="muted">先看白話重點和名詞解釋</span></div><div><b>🎬</b>② 動畫影片<br><span class="muted">按播放，一步一步看懂</span></div><div><b>🧩</b>③ 圖解教室<br><span class="muted">流程圖、比較圖再確認</span></div><div><b>🃏</b>④ 記憶翻卡<br><span class="muted">翻一翻，考考自己</span></div><div><b>📝</b>⑤ 小測驗<br><span class="muted">答錯有解析，馬上弄懂</span></div><div><b>📄</b>⑥ PDF 考卷<br><span class="muted">下載列印，紙筆再練一次</span></div></div></section>`;
  BOOKS.forEach(b=>{ const es=SEQ.filter(e=>e.book===b.id); h+=`<div class="bookh" id="bk-${b.id}"><span class="pill" style="background:${b.color}">${b.emo} ${b.name}</span><span class="en">${b.en}</span><span class="ln" style="background:${b.color}"></span></div>`+(V.note&&V.note[b.id]?`<div class="vnote">ℹ️ ${V.note[b.id]}</div>`:'')+`<div class="sgrid">`+
    es.map(e=>{ const c=CH.find(x=>x.id===e.id); return `<button class="sbtn" style="--acc:${b.color}" onclick="go('u-${c.id}-1')"><span class="emo">${c.emo}</span><span class="no">${e.label}</span><h3>${c.title}</h3><span class="en">${c.en}</span>${VER!=='all'?`<span class="les">${V.name}：${e.lesson}</span>`:''}<span class="hook">${c.hook}</span>${pr[c.id]!=null?`<span class="done">✅ 已完成 · 測驗 ${pr[c.id]} 分</span>`:`<span class="muted">🎬 影片 ${c.vid.S.length} 幕 · 📝 ${c.qs.length} 題 · 📄 PDF</span>`}</button>`; }).join('')+`</div>`; });
  app.innerHTML=h; }

function unit(id,step){ const c=CH.find(x=>x.id===id); if(!c) return home(); const b=bookOf(c), e=ent(id); step=+step||1; const idx=SEQ.findIndex(x=>x.id===id), nx=idx>=0?SEQ[idx+1]:null, nc=nx?CH.find(x=>x.id===nx.id):null;
  const tabs=['📖 重點速讀','🎬 動畫影片','🧩 圖解教室','🃏 記憶翻卡','📝 小測驗','📄 PDF 考卷'];
  let h=`<div style="--acc:${b.color}"><section class="card unit-head"><div class="emo">${c.emo}</div><div style="flex:1;min-width:200px"><span class="bk">${b.name} · ${e.label}</span>${VER!=='all'&&e.lesson?`<span class="les">${VERS[VER].name}：${e.lesson}</span>`:''}<h1>${c.title}</h1><div class="en">${c.en}</div></div>
    <div class="mascot"><div class="face">🦁</div><div class="bub">${c.mascot}</div></div></section>
    <div class="steps">${tabs.map((t,i)=>`<button class="${step===i+1?'on':''}" onclick="go('u-${id}-${i+1}')">${t}</button>`).join('')}</div><section class="card" id="body"></section>
    <div class="actions">${step>1?`<button class="btn ghost" onclick="go('u-${id}-${step-1}')">← 上一步</button>`:''}${step<6?`<button class="btn" onclick="go('u-${id}-${step+1}')">下一步：${tabs[step]} →</button>`:''}${step>=5&&nc?`<button class="btn gold" onclick="go('u-${nc.id}-1')">下一章：${nc.title} →</button>`:''}<button class="btn ghost" onclick="go('')">🏠 回首頁</button></div></div>`;
  app.innerHTML=h; const body=$('#body');
  if(step===1){ body.innerHTML=`<h2 class="sec">📖 這一章在學什麼？</h2><p style="font-size:19px;margin-top:0">${c.intro||c.hook}</p>`+(c.words?`<h2 class="sec">🔤 先認識幾個名詞</h2><div class="words">${c.words.map(w=>`<span><b>${w[0]}</b>：${w[1]}</span>`).join('')}</div><br>`:'')+
      `<h2 class="sec">⭐ 重點一次看懂</h2><div class="kp">${c.points.map((p,i)=>`<div class="pt"><div class="n">${i+1}</div><div><div class="tt">${p[0]}</div><div class="bd">${p[1]}</div></div></div>`).join('')}</div>${c.tb?`<h2 class="sec" style="margin-top:18px">📊 ${c.tb.t}</h2><div style="overflow-x:auto"><table class="tb"><tr>${c.tb.h.map(x=>`<th>${x}</th>`).join('')}</tr>${c.tb.r.map(r=>`<tr>${r.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</table></div>`:''}<div class="mnem">💡 口訣：${c.mnem}</div>`; }
  else if(step===2){ body.innerHTML=`<h2 class="sec">🎬 動畫小影片：按下播放，跟著字幕一幕一幕看</h2><div id="pl"></div><p class="muted" style="text-align:center;margin-bottom:0">可以暫停、倒回上一幕，或點進度條跳到任何一幕；看不懂就多看一次！</p>`; PLAYER=makePlayer($('#pl'),c,e.label); }
  else if(step===3){ const v=c.vid, N=v.S.length;
    body.innerHTML=`<h2 class="sec">🧩 圖解教室：一張圖看懂</h2>`+(c.tl?`<div class="figbox"><h3>⏳ 重要年代</h3>${tlFig(c.tl,'先後順序一眼看懂',bookOf(c).color)}<div class="cap">由上往下就是時間的先後，考試常考「先後順序」。</div></div>`:'')+`<div class="figbox" id="mainfig"><h3>${v.title}（分解圖）</h3><div class="chipw">${v.S.map((_,k)=>`<button class="chip" data-k="${k}">第 ${k+1} 步</button>`).join('')}<button class="chip" data-k="all">全部疊在一起</button></div>${figHtml(v.fig)}<div class="cap" id="stepcap"></div><div class="cap muted">${v.cap||''}</div></div>`+(c.figs||[]).map(f=>`<div class="figbox"><h3>${f.t}</h3>${figHtml(f.h)}<div class="cap">${f.cap||''}</div></div>`).join('');
    body.querySelectorAll('.figbox:not(#mainfig) .L').forEach(x=>x.classList.add('on')); const mf=$('#mainfig');
    const setK=k=>{ mf.querySelectorAll('.chip').forEach(b2=>b2.classList.toggle('on',b2.dataset.k===String(k))); if(k==='all'){ mf.querySelectorAll('.L').forEach(x=>{x.classList.add('on');x.classList.remove('new');}); $('#stepcap').innerHTML='所有步驟疊在一起的完整圖（資訊較多，建議一步一步看）。'; } else { applyScene(mf,v.fig,+k,false); $('#stepcap').innerHTML=`<b>第 ${+k+1} 步：</b>`+v.S[+k]; } };
    mf.querySelector('.chipw').onclick=ev=>{ if(ev.target.dataset.k!=null) setK(ev.target.dataset.k); }; setK(N-1); }
  else if(step===4){ body.innerHTML=`<h2 class="sec">🃏 記憶翻卡：先在心裡回答，再點卡片翻面</h2><div class="fgrid">${c.cards.map(k=>`<div class="flip" onclick="this.classList.toggle('on')"><div class="in"><div class="f">${k[0]}</div><div class="b">${k[1]}</div></div></div>`).join('')}</div><div class="mnem">💡 口訣：${c.mnem}</div>`; }
  else if(step===5) quiz(c,body);
  else { const card=(ic,t,d,s,tv)=>`<div class="pdfc"><div class="ic">${ic}</div><h3>${t}</h3><div class="muted">${d}</div><div class="actions"><button class="btn sm" onclick="makePdf('${id}','${s}',this)">⬇️ 學生版 PDF</button><button class="btn sm gold" onclick="makePdf('${id}','${tv}',this)">⬇️ 教師版 PDF</button></div><div class="actions" style="margin-top:8px"><button class="btn sm ghost" onclick="go('p-${id}-${s}')">👀 線上預覽學生版</button><button class="btn sm ghost" onclick="go('p-${id}-${tv}')">👀 預覽教師版</button></div></div>`;
    body.innerHTML=`<h2 class="sec">📄 PDF 考卷：下載列印，用紙筆再練一次</h2><div class="pdfgrid">${card('📘','重點整理＋基礎練習卷','本章重點、圖解與 '+c.qs.length+' 題基礎選擇題','s','t')}${card('📕','標準到進階考卷','6 題選擇＋4 題填充（滿分 100 分）','xs','xt')}</div><p class="muted" style="text-align:center;margin-bottom:0">教師版含紅字答案與解析。PDF 會附「皇家大衛補習班」頁首、頁碼與浮水印。</p>`; }
}

function quiz(c,body){ const ABC=['A','B','C','D']; let done=0,score=0; const N=c.qs.length;
  const qs=c.qs.map(q=>{ const o=q.o.map((t,i)=>({t,ok:i===0})); for(let i=o.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [o[i],o[j]]=[o[j],o[i]]; } return {q:q.q,o,e:q.e}; });
  body.innerHTML=`<h2 class="sec">📝 小測驗：選一個答案，馬上知道對不對</h2><div class="qprog"><i id="qp"></i></div>`+qs.map((q,k)=>`<div class="q" id="q${k}"><div class="qt"><span class="n">${k+1}</span>${q.q}</div>${q.o.map((o,i)=>`<button class="opt" data-k="${k}" data-i="${i}"><span class="ab">(${ABC[i]})</span><span>${o.t}</span></button>`).join('')}</div>`).join('')+`<div id="res"></div>`;
  body.querySelectorAll('.opt').forEach(btn=>btn.onclick=()=>{ const k=+btn.dataset.k,i=+btn.dataset.i,q=qs[k],box=$('#q'+k); if(box.classList.contains('done')) return; box.classList.add('done'); done++;
    const ok=q.o[i].ok; if(ok) score++; else btn.classList.add('wrong'); box.querySelectorAll('.opt').forEach((b2,j)=>{ if(q.o[j].ok) b2.classList.add('correct'); });
    box.querySelector('.qt').insertAdjacentHTML('afterbegin',`<span class="mark" style="color:${ok?'var(--ok)':'var(--bad)'}">${ok?'⭕':'❌'}</span>`); box.insertAdjacentHTML('beforeend',`<div class="exp">💬 解析：${q.e}</div>`);
    $('#qp').style.width=(done/N*100)+'%';
    if(done===N){ const pct=Math.round(score/N*100), st=pct>=90?3:pct>=70?2:pct>=50?1:0; const pr=load(); pr[c.id]=Math.max(pr[c.id]||0,pct); save(pr);
      $('#res').innerHTML=`<div class="result"><div class="stars">${'⭐'.repeat(st)}${'☆'.repeat(3-st)}</div><div class="big">${pct} 分</div><p>${pct>=90?'太強了！這一章你已經完全掌握！':pct>=70?'很不錯！把錯的題目解析再看一次就更穩了。':'別灰心，回去再看一次動畫影片，再來挑戰一次！'}</p><div class="actions"><button class="btn gold" onclick="go('u-${c.id}-5')">🔁 再考一次</button><button class="btn ghost" onclick="go('u-${c.id}-2')">🎬 再看一次影片</button><button class="btn" onclick="go('u-${c.id}-6')">📄 下載 PDF 考卷</button></div></div>`;
      if(pct>=70) confetti(); $('#res').scrollIntoView({behavior:'smooth',block:'center'}); } });
}

/* ---------- 動畫影片播放器 ---------- */
function makePlayer(host,c,label){ const v=c.vid, S=v.S, N=S.length; let i=-1, playing=false, timer=null, voice=true, speed=1, alive=true, token=0;
  const synth=(()=>{ try{ return window.speechSynthesis||null; }catch(e){ return null; } })();
  let VD=(window.VOICE||{})[c.id]||null; let au=null, tick=null; const canVoice=!!(VD||synth);
  host.innerHTML=`<div class="player paused"><div class="ttl"><span class="ep">${bookOf(c).name} ${label||''}</span>${v.title}<span style="flex:1"></span><span class="tm" style="color:#c9d3f5;font-size:14px;font-weight:400">共 ${N} 幕</span></div>
    <div class="stage">${figHtml(v.fig)}<div class="cover"><div class="pb">▶</div><h3>${v.title}</h3><div>點一下開始播放 · 共 ${N} 幕</div></div></div>
    <div class="sub"><span class="no">字幕</span><span class="tx">按下 ▶ 播放，動畫會一步一步畫出來，旁白會說明每一步。</span></div>
    <div class="bar">${S.map((_,k)=>`<i data-k="${k}"></i>`).join('')}</div>
    <div class="ctl"><button class="main" data-a="play">▶ 播放</button><button data-a="prev">⏮ 上一幕</button><button data-a="next">下一幕 ⏭</button><button data-a="re">↺ 重播</button><span class="sp"></span><button data-a="voice">${canVoice?'🔊 旁白：開':'🔇 此裝置無旁白'}</button><button data-a="speed">速度 1×</button></div></div>`;
  const root=host.firstChild, sub=root.querySelector('.sub .tx'), no=root.querySelector('.sub .no'), bars=[...root.querySelectorAll('.bar i')], cover=root.querySelector('.cover'), pbtn=root.querySelector('[data-a=play]');
  const plain=t=>t.replace(/<[^>]+>/g,'').replace(/[（(][^）)]*[）)]/g,m=>m.length>14?'':m);
  const stopAll=()=>{ clearTimeout(timer); clearInterval(tick); token++; try{ synth&&synth.cancel(); }catch(e){} if(au){ try{ au.pause(); }catch(e){} } };
  function show(k){ stopAll(); i=Math.max(0,Math.min(N-1,k)); cover.classList.add('hidden'); applyScene(root,v.fig,i,true);
    sub.innerHTML=S[i]; no.textContent=`第 ${i+1}／${N} 幕`; const txt=plain(S[i]); const dur=(VD?VD.d[i]+0.5:Math.max(4.5,txt.length*0.27))/speed;
    bars.forEach((b,j)=>{ b.className=j<i?'past':j===i?'now':''; b.style.setProperty('--dur',dur+'s'); if(j===i){ b.style.animation='none'; void b.offsetWidth; b.style.animation=''; } });
    if(!playing) return; const my=++token; const nextStep=()=>{ if(!alive||my!==token||!playing) return; if(i<N-1) show(i+1); else { playing=false; ui(); sub.innerHTML=S[i]+'　<b>🎉 影片結束，按「↺ 重播」可以再看一次。</b>'; } };
    if(voice&&VD){ if(!au){ au=new Audio(VD.f); au.preload='auto'; au.onerror=()=>{ VD=null; au=null; clearInterval(tick); if(playing) show(i); }; }
      const A=au, st=VD.o[i], en=st+VD.d[i], t0=Date.now(); A.playbackRate=speed;
      const seek=()=>{ if(my!==token) return; try{ if(Math.abs(A.currentTime-st)>0.35) A.currentTime=st; }catch(e){} };
      if(A.readyState>=1) seek(); else A.addEventListener('loadedmetadata',seek,{once:true});
      try{ const pr=A.play(); if(pr&&pr.catch) pr.catch(()=>{}); }catch(e){}
      tick=setInterval(()=>{ if(my!==token){ clearInterval(tick); return; } if(A.ended||A.currentTime>=en+0.2||Date.now()-t0>dur*1000+9000){ clearInterval(tick); if(i>=N-1){ try{ A.pause(); }catch(e){} } nextStep(); } },80); return; }
    timer=setTimeout(nextStep,dur*1000+(voice&&synth?2500:300));
    if(voice&&synth){ try{ const u=new SpeechSynthesisUtterance(txt); u.lang='zh-TW'; u.rate=Math.min(1.6,1.0*speed); const vs=synth.getVoices().filter(x=>/zh[-_]TW|cmn-Hant|zh-Hant/i.test(x.lang)); if(vs[0]) u.voice=vs[0];
        u.onend=()=>{ if(my!==token) return; clearTimeout(timer); timer=setTimeout(nextStep,700); }; synth.speak(u); }catch(e){} } }
  function ui(){ root.classList.toggle('paused',!playing); pbtn.textContent=playing?'⏸ 暫停':(i>=N-1?'↺ 重播':'▶ 播放'); }
  const play=()=>{ playing=true; ui(); show(i>=N-1||i<0?0:i); }, pause=()=>{ playing=false; stopAll(); ui(); };
  cover.onclick=play;
  root.querySelector('.ctl').onclick=e=>{ const a=e.target.dataset.a; if(!a) return;
    if(a==='play') playing?pause():play(); else if(a==='prev') show(i-1); else if(a==='next') show(i+1); else if(a==='re'){ playing=true; ui(); show(0); }
    else if(a==='voice'){ if(!canVoice) return; voice=!voice; e.target.textContent=voice?'🔊 旁白：開':'🔇 旁白：關'; if(!voice){ try{ synth&&synth.cancel(); }catch(_){} if(au){ try{ au.pause(); }catch(_){} } } if(playing) show(i); }
    else if(a==='speed'){ speed=speed===1?1.3:speed===1.3?0.8:1; e.target.textContent='速度 '+speed+'×'; if(playing) show(i); } };
  root.querySelector('.bar').onclick=e=>{ if(e.target.dataset.k!=null) show(+e.target.dataset.k); };
  return {kill(){ alive=false; stopAll(); au=null; }, show, n:N};
}

/* ---------- PDF 考卷 ---------- */
const ABC=['A','B','C','D'];
const strip=t=>String(t).replace(/<\/?b>/g,'');
function mcOrder(id,k,q){ const o=q.o||q[1]; const pos=([...id].reduce((a,ch)=>a+ch.charCodeAt(0),0)+k*3)%4; const rest=o.slice(1); const out=rest.slice(0,pos).concat([o[0]],rest.slice(pos)); return {opts:out,a:pos}; }
function mcBlock(id,k,qt,opts,a,e,T){ const long=opts.some(x=>[...x].length>13);
  return `<div class="pq"><div class="st"><span class="par">（${T?`<span class="ans"> ${ABC[a]} </span>`:'　　'}）${k+1}.</span><span>${qt}</span></div><div class="po${long?' one':''}">${opts.map((x,i)=>`<span>(${ABC[i]}) ${x}</span>`).join('')}</div>${T?`<div class="pexp">解析：${e}</div>`:''}</div>`; }
function sheetBody(c,v){ const T=v==='t'||v==='xt', X=v[0]==='x', b=bookOf(c), e=ent(c.id), E=EX[c.id]; let h=`<article class="sheet"><h1>${b.name}公民　${c.title}</h1><div class="sub">${X?'標準到進階考卷':'重點整理＋基礎練習卷'}（${T?'教師版':'學生版'}）${VER!=='all'&&e.lesson?'｜'+VERS[VER].name+' '+e.label+' '+e.lesson:''}</div><div class="info"><span>班級：＿＿＿＿＿</span><span>座號：＿＿＿</span><span>姓名：＿＿＿＿＿＿＿</span><span>得分：＿＿＿＿</span></div>`;
  if(!X){ h+=`<h2>一、重點整理</h2>`+c.points.map((p,i)=>`<div class="pk">${i+1}. <b>${p[0]}</b>：${strip(p[1])}</div>`).join('')+(c.tl?`<h2>重要年代</h2>`+c.tl.map(t=>`<div class="pk"><b>${t[0]}</b>　${strip(t[1])}</div>`).join(''):'')+`<div class="pmn">口訣：${c.mnem}</div><div class="pfg" data-main="1">${figHtml(c.vid.fig)}<div style="font-size:14px">${c.vid.title}${c.vid.cap?'（'+c.vid.cap.replace(/。$/,'')+'）':''}</div></div><h2>二、基礎練習（選擇題）</h2>`;
    c.qs.forEach((q,k)=>{ const m=mcOrder(c.id,k,q); h+=mcBlock(c.id,k,q.q,m.opts,m.a,q.e,T); });
    if(T) h+=`<div class="key"><h2>三、答案速查</h2><table><tr><th>題號</th>${c.qs.map((q,k)=>`<td>${k+1}</td>`).join('')}</tr><tr><th>答案</th>${c.qs.map((q,k)=>`<td class="ans">${ABC[mcOrder(c.id,k,q).a]}</td>`).join('')}</tr></table></div>`; }
  else { h+=`<h2>一、選擇題（每題 10 分，共 60 分）</h2>`; E.mc.forEach((q,k)=>{ const m=mcOrder(c.id+'x',k,q); h+=mcBlock(c.id,k,q[0],m.opts,m.a,q[2],T); });
    h+=`<h2>二、填充題（每題 10 分，共 40 分）</h2>`; E.fill.forEach((q,k)=>{ h+=`<div class="pq pfl"><div class="st"><span class="par">${k+1}.</span><span>${q[0]}</span></div>${T?`<div class="pexp" style="margin-left:1.6em"><b>答：${q[1]}</b>　解析：${q[2]}</div>`:''}</div>`; });
    if(T) h+=`<div class="key"><h2>三、答案速查</h2><table><tr><th>選擇</th>${E.mc.map((q,k)=>`<td>${k+1}</td>`).join('')}</tr><tr><th>答案</th>${E.mc.map((q,k)=>`<td class="ans">${ABC[mcOrder(c.id+'x',k,q).a]}</td>`).join('')}</tr></table><table style="margin-top:6px"><tr><th>填充</th><th>答案</th></tr>${E.fill.map((q,k)=>`<tr><td>${k+1}</td><td class="ans" style="text-align:left">${q[1]}</td></tr>`).join('')}</table></div>`; }
  return h+`</article>`; }
/* 考卷上的主圖：只留要印出的圖層 */
function fixSheetFig(root,c){ root.querySelectorAll('.pfg[data-main] svg').forEach(svg=>{ const fig=c.vid.fig, keep=fig.pv||(fig.vis?fig.vis[fig.vis.length-1]:null); svg.querySelectorAll('.L').forEach(el=>{ if(keep&&!keep.includes(+el.dataset.l)) el.remove(); else el.classList.add('on'); }); svg.querySelectorAll('.flow,.blink,.rainf,.drift,.rise,.spin').forEach(el=>el.setAttribute('class','')); }); }
const pdfName=(c,v)=>`皇家大衛公民_${bookOf(c).name}_${c.title.replace(/[：:、／\/？?（）()]/g,'')}_${v[0]==='x'?'進階考卷':'重點練習卷'}_${(v==='t'||v==='xt')?'教師版':'學生版'}.pdf`;
function sheet(id,v){ const c=CH.find(x=>x.id===id); if(!c) return home(); const names={s:'📘 基礎卷・學生版',t:'📘 基礎卷・教師版',xs:'📕 進階考卷・學生版',xt:'📕 進階考卷・教師版'};
  app.innerHTML=`<div class="pbar"><button class="btn ghost sm" onclick="go('u-${id}-6')">← 回到本章</button><div class="seg">${Object.keys(names).map(k=>`<button class="${k===v?'on':''}" onclick="go('p-${id}-${k}')">${names[k]}</button>`).join('')}</div><button class="btn gold" onclick="makePdf('${id}','${v}',this)">⬇️ 下載這份 PDF</button></div>${sheetBody(c,v)}`; fixSheetFig(app,c); }
const loadJs=src=>new Promise((ok,no)=>{ const s=document.createElement('script'); s.src=src; s.onload=ok; s.onerror=()=>no(new Error('load '+src)); document.head.appendChild(s); });
/* SVG 先轉成點陣圖，避免 PDF 中圖形被裁切或走樣 */
let FONT_CSS=null;
async function fontCss(){ if(FONT_CSS!==null) return FONT_CSS; const b64=async u=>{ const r=await fetch(u); if(!r.ok) throw 0; const b=new Uint8Array(await r.arrayBuffer()); let t=''; for(let i=0;i<b.length;i+=32768) t+=String.fromCharCode.apply(null,b.subarray(i,i+32768)); return 'data:font/woff2;base64,'+btoa(t); };
  try{ const [k,a,bd,k2]=await Promise.all([b64('fonts/twkai.woff2'),b64('fonts/tinos-400.woff2'),b64('fonts/tinos-700.woff2'),b64('fonts/twkai-sup.woff2')]);
    FONT_CSS=`@font-face{font-family:"RDKai";src:url(${k}) format("woff2")}@font-face{font-family:"RDKai";src:url(${k2}) format("woff2");unicode-range:U+3007,U+515A,U+54D6,U+564D,U+574C,U+7460,U+8599,U+8D0C}@font-face{font-family:"RDSerif";font-weight:400;src:url(${a}) format("woff2")}@font-face{font-family:"RDSerif";font-weight:700;src:url(${bd}) format("woff2")}`; }catch(e){ FONT_CSS=''; } return FONT_CSS; }
async function rasterSvgs(root){ const fcss=await fontCss(); for(const svg of [...root.querySelectorAll('svg')]){ const r=svg.getBoundingClientRect(), vb=svg.viewBox.baseVal, w=Math.round(r.width), hh=Math.round(r.width*vb.height/vb.width), sc=2.5;
    const cl=svg.cloneNode(true); cl.setAttribute('width',w*sc); cl.setAttribute('height',hh*sc); cl.querySelectorAll('.L').forEach(el=>el.setAttribute('opacity','1'));
    const st=document.createElementNS('http://www.w3.org/2000/svg','style'); st.textContent=fcss+'text{font-family:"RDSerif","RDKai",serif}'; cl.insertBefore(st,cl.firstChild);
    const url='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(cl));
    const img=new Image(); await new Promise(ok=>{ img.onload=ok; img.onerror=ok; img.src=url; }); try{ await img.decode(); }catch(e){} await new Promise(ok=>setTimeout(ok,fcss?350:0));
    const cv=document.createElement('canvas'); cv.width=w*sc; cv.height=hh*sc; const g=cv.getContext('2d'); g.fillStyle='#fff'; g.fillRect(0,0,cv.width,cv.height); try{ g.drawImage(img,0,0,cv.width,cv.height); }catch(e){}
    const out=new Image(); out.src=cv.toDataURL('image/png'); out.style.width=w+'px'; out.style.height=hh+'px'; out.style.display='block'; out.style.margin='0 auto'; await new Promise(ok=>{ out.onload=ok; out.onerror=ok; }); svg.replaceWith(out); } }
let PDF_BUSY=false;
async function makePdf(id,v,btn){ if(PDF_BUSY) return; PDF_BUSY=true; const c=CH.find(x=>x.id===id), old=btn?btn.textContent:''; if(btn) btn.textContent='⏳ 製作中…';
  const stage=document.createElement('div'); stage.className='pdfstage'; document.body.appendChild(stage);
  try{ if(!window.html2canvas) await loadJs('lib/html2canvas.min.js'); if(!window.jspdf) await loadJs('lib/jspdf.umd.min.js'); try{ await document.fonts.ready; }catch(e){}
    const PW=794,PH=1123,MT=72,MB=64,CHT=PH-MT-MB;
    stage.innerHTML=`<div class="pdfpage" style="height:auto"><div class="pc">${sheetBody(c,v)}</div></div>`; fixSheetFig(stage,c); await rasterSvgs(stage);
    const blocks=[...stage.querySelector('.sheet').children], top0=blocks[0].getBoundingClientRect().top; const pos=blocks.map(el=>{ const r=el.getBoundingClientRect(); return [r.top-top0,r.bottom-top0]; });
    const pages=[[]]; let start=0; blocks.forEach((el,i)=>{ let brk=pos[i][1]-start>CHT&&pages[pages.length-1].length; if(!brk&&el.tagName==='H2'&&i+1<blocks.length&&pos[i+1][1]-start>CHT&&pages[pages.length-1].length) brk=true; if(brk){ pages.push([]); start=pos[i][0]; } pages[pages.length-1].push(el); });
    stage.innerHTML=''; const doc=new window.jspdf.jsPDF({unit:'mm',format:'a4',compress:true});
    for(let p=0;p<pages.length;p++){ const pg=document.createElement('div'); pg.className='pdfpage'; pg.innerHTML=`<img class="pwm" src="wm.png" alt=""><div class="ph">皇家大衛補習班</div><div class="pc"><article class="sheet"></article></div><div class="pn">${p+1}</div>`;
      pages[p].forEach(el=>pg.querySelector('.sheet').appendChild(el)); stage.appendChild(pg);
      const cv=await window.html2canvas(pg,{scale:2,backgroundColor:'#ffffff',logging:false,width:PW,height:PH,windowWidth:1100}); if(p) doc.addPage(); doc.addImage(cv.toDataURL('image/jpeg',0.92),'JPEG',0,0,210,297,undefined,'FAST'); stage.removeChild(pg); }
    const blob=doc.output('blob'), filename=pdfName(c,v); window.__pdfPages=pages.length;
    const dl=(window.claude&&window.claude.use)?await window.claude.use('downloads'):null;
    if(dl){ await dl.save({filename,data:blob}); toast('PDF 已存檔 ✅'); }
    else if(window.claude){ toast('這個畫面無法存檔，請改用電腦瀏覽器開啟'); }
    else { const u=URL.createObjectURL(blob), a=document.createElement('a'); a.href=u; a.download=filename; document.body.appendChild(a); a.click(); a.remove(); window.__lastPdf=blob.size; window.__lastBlob=blob; }
  }catch(e){ const code=e&&e.code; toast(code==='declined'?'已取消下載':code==='rate_limited'?'請稍等一下再按一次':(code==='host_unavailable'||code==='unavailable')?'這個畫面無法存檔，請改用電腦瀏覽器開啟':'PDF 製作失敗，請再試一次'); window.__pdfErr=String(e&&(e.message||e.code||e)); }
  finally{ stage.remove(); if(btn) btn.textContent=old; PDF_BUSY=false; } }

function render(){ if(!USER) return loginPage(); const p=ROUTE.split('-').filter(Boolean); if(p[0]==='u') unit(p[1],p[2]); else if(p[0]==='p') sheet(p[1],['s','t','xs','xt'].includes(p[2])?p[2]:'s'); else home(); }
window.addEventListener('hashchange',()=>{ const h=location.hash.replace(/^#/,''); if(h!==ROUTE){ if(PLAYER){ PLAYER.kill(); PLAYER=null; } ROUTE=h; render(); } });
authStart();
