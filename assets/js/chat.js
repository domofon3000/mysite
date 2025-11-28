// Простий локальний чат (на одному пристрої) + автооновлення
(function(){
  const list = document.getElementById('chat-list');
  const form = document.getElementById('chat-form');
  if(!list||!form) return;
  const KEY='cms_chat_messages';
  const read=()=>JSON.parse(localStorage.getItem(KEY)||'[]');
  const write=(arr)=>localStorage.setItem(KEY, JSON.stringify(arr));
  const render=()=>{ const items=read().slice(0,100); list.innerHTML = items.map(i=>`<div class="card" style="padding:10px"><strong>${i.user}</strong> <span style="color:#9aa7bd">${new Date(i.ts).toLocaleTimeString()}</span><div>${i.text}</div></div>`).join(''); };
  form.addEventListener('submit',(e)=>{
    e.preventDefault();
    const user=form.querySelector('[name=user]').value.trim()||'Гість';
    const text=form.querySelector('[name=text]').value.trim();
    if(!text) return;
    const arr=read(); arr.unshift({user,text,ts:Date.now()}); write(arr); form.reset(); render();
  });
  render();
  setInterval(render, 5000);
})();
