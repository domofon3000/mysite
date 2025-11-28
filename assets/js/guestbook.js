// Гостьова книга на localStorage
(function(){
  const listEl = document.getElementById('guestbook-list');
  const form = document.getElementById('guestbook-form');
  if(!listEl||!form) return;
  const KEY='cms_guestbook_entries';
  const read=()=>JSON.parse(localStorage.getItem(KEY)||'[]');
  const write=(arr)=>localStorage.setItem(KEY, JSON.stringify(arr));
  const render=()=>{ const items=read(); listEl.innerHTML = items.map(i=>`<div class="card" style="padding:12px"><strong>${i.name}</strong><div style="color:#9aa7bd">${new Date(i.ts).toLocaleString()}</div><div style="margin-top:6px">${i.msg}</div></div>`).join(''); };
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const name=form.querySelector('[name=name]').value.trim()||'Гість';
    const msg=form.querySelector('[name=message]').value.trim();
    if(!msg) return;
    const arr=read(); arr.unshift({name,msg,ts:Date.now()}); write(arr); form.reset(); render();
  });
  render();
})();
