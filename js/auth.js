/* ===== 登入：中文全名＋Email，由 Google 試算表名單驗證，並記錄每次登入 ===== */
(function(){try{const st=document.createElement('style');st.textContent='.lcard input{color:#1f2a44!important;-webkit-text-fill-color:#1f2a44!important;caret-color:#1f2a44;color-scheme:light}.lcard input::placeholder{color:#9a927f!important;-webkit-text-fill-color:#9a927f!important;opacity:1}.lcard input:-webkit-autofill{-webkit-box-shadow:0 0 0 40px #fffdf7 inset!important}';document.head.appendChild(st);}catch(e){}})();
const CFG=window.SITE_CONFIG||{}, AKEY='rdciv-user';
let USER=null; try{ USER=JSON.parse(localStorage.getItem(AKEY)||'null'); }catch(e){}
const escH=s=>String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
function devInfo(){ const u=navigator.userAgent||''; const os=/Windows/.test(u)?'Windows':/iPhone|iPad/.test(u)?'iOS':/Android/.test(u)?'Android':/Mac OS/.test(u)?'Mac':/Linux/.test(u)?'Linux':'其他';
  const br=/Edg\//.test(u)?'Edge':/CriOS|Chrome\//.test(u)?'Chrome':/Firefox\//.test(u)?'Firefox':/Safari\//.test(u)?'Safari':'其他'; return os+'／'+br+'／'+(screen.width+'x'+screen.height); }
async function authApi(payload){ const ac=new AbortController(), t=setTimeout(()=>ac.abort(),45000);
  try{ const r=await fetch(CFG.sheetUrl,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(Object.assign({site:CFG.site||'',device:devInfo()},payload)),redirect:'follow',signal:ac.signal}); return await r.json(); } finally{ clearTimeout(t); } }
function whoBar(){ const el=document.getElementById('who'); if(!el) return; el.innerHTML=USER?`<span class="whon">👤 ${escH(USER.name)}</span><button onclick="logout()">登出</button>`:''; const hb=document.getElementById('homeBtn'); if(hb) hb.style.display=USER?'':'none'; }
function loginPage(msg){ whoBar(); const note=CFG.preview?'':(!CFG.sheetUrl?'<div class="lnote">⚠️ 尚未設定試算表後台，暫時無法登入。</div>':'');
  app.innerHTML=`<div class="login"><div class="card lcard"><div class="lemo">⚖️</div><h2>歡迎來到皇家大衛公民速通站</h2><p class="lsub">請輸入報名時登記的 <b>中文全名</b> 和 <b>Email</b>，在名單內的同學才能進入。</p>
  <form onsubmit="return doLogin(event)" autocomplete="on"><label>中文全名<input id="lgName" type="text" maxlength="20" placeholder="例如：王小明" autocomplete="name" required></label>
  <label>Email<input id="lgEmail" type="text" maxlength="100" placeholder="例如：student@example.com" autocomplete="email" inputmode="email" required></label>
  <div class="lerr" id="lgErr">${msg?escH(msg):''}</div><button class="btn" id="lgBtn" type="submit">登入</button></form>${note}
  <p class="lfoot">登入時間與裝置會記錄在老師的名單後台。</p></div></div>`; const n=document.getElementById('lgName'); if(n) try{ n.focus(); }catch(e){} }
async function doLogin(ev){ ev.preventDefault(); const err=document.getElementById('lgErr'), btn=document.getElementById('lgBtn');
  const name=document.getElementById('lgName').value.replace(/[\s　]+/g,''), email=document.getElementById('lgEmail').value.trim().toLowerCase();
  if(!/^[㐀-鿿·‧]{2,10}$/.test(name)){ err.textContent='請輸入中文全名（2 個字以上，不要用英文或暱稱）。'; return false; }
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)&&!/^[a-z0-9]{6,30}$/.test(email)){ err.textContent='Email 格式不正確，請再檢查一次。'; return false; }
  if(CFG.preview){ setUser({name,email}); return false; }
  if(!CFG.sheetUrl){ err.textContent='尚未設定試算表後台，暫時無法登入。'; return false; }
  btn.disabled=true; btn.textContent='核對名單中…'; err.textContent='';
  try{ const r=await authApi({action:'login',type:'登入',name,email});
    if(r&&r.ok){ try{ sessionStorage.setItem(AKEY+'-seen','1'); }catch(e){} setUser({name:r.name||name,email}); }
    else{ err.textContent=(r&&r.reason==='denied')?'這個姓名和 Email 不在名單內。請確認和報名時填寫的完全相同，或請老師協助。':'登入失敗，請稍後再試。'; btn.disabled=false; btn.textContent='登入'; }
  }catch(e){ err.textContent='連不上名單後台，請檢查網路後再試一次。'; btn.disabled=false; btn.textContent='登入'; }
  return false; }
function setUser(u){ USER=u; try{ localStorage.setItem(AKEY,JSON.stringify(u)); }catch(e){} whoBar(); render(); window.scrollTo(0,0); }
function logout(){ USER=null; try{ localStorage.removeItem(AKEY); sessionStorage.removeItem(AKEY+'-seen'); }catch(e){} if(typeof PLAYER!=='undefined'&&PLAYER){ PLAYER.kill(); PLAYER=null; } loginPage(); window.scrollTo(0,0); }
/* 已登入的裝置再次開啟網站：背景重新核對名單（被移出名單就登出），並記一筆「回訪」 */
function authStart(){ whoBar(); if(!USER) return loginPage(); render(); if(CFG.preview||!CFG.sheetUrl) return; let seen=false; try{ seen=!!sessionStorage.getItem(AKEY+'-seen'); }catch(e){} if(seen) return;
  authApi({action:'login',type:'回訪',name:USER.name,email:USER.email}).then(r=>{ if(r&&r.ok){ try{ sessionStorage.setItem(AKEY+'-seen','1'); }catch(e){} } else if(r&&r.reason==='denied'){ USER=null; try{ localStorage.removeItem(AKEY); }catch(e){} if(typeof PLAYER!=='undefined'&&PLAYER){ PLAYER.kill(); PLAYER=null; } loginPage('你的帳號目前不在名單內，請重新登入或洽老師。'); } }).catch(()=>{}); }
