// Дуже простий клієнтський пошук по заголовках і описах
const SEARCH_INDEX = [
  {href:'index.html', title:'Головна', text:'CMS, огляд, навігація, пошук'},
  {href:'about.html', title:'Про CMS', text:'Що таке CMS, системи керування контентом'},
  {href:'history.html', title:'Історія', text:'Еволюція CMS, етапи розвитку'},
  {href:'types.html', title:'Типи', text:'Headless, традиційні, статичні'},
  {href:'architecture.html', title:'Архітектура', text:'Компоненти, схеми, API'},
  {href:'implementation.html', title:'Впровадження', text:'Кроки, інструменти, практики'},
  {href:'cases.html', title:'Кейси', text:'Приклади використання, бізнес кейси'},
  {href:'gallery.html', title:'Галерея', text:'Зображення, SVG GIF PNG JPEG'},
  {href:'media.html', title:'Медіа', text:'Відео, аудіо, відтворення'},
  {href:'quiz.html', title:'Тест', text:'Питання з CMS, оцінка'},
  {href:'guestbook.html', title:'Гостьова', text:'Записи відвідувачів'},
  {href:'chat.html', title:'Чат', text:'Обговорення в реальному часі'},
  {href:'contacts.html', title:'Контакти', text:'Форма повідомлення'},
  {href:'register.html', title:'Реєстрація', text:'Створення облікового запису'},
  {href:'search.html', title:'Пошук', text:'Результати пошуку'},
  {href:'faq.html', title:'FAQ — Часті питання', text:'Питання та відповіді, різниця headless і традиційної CMS, безпека, продуктивність'},
  {href:'resources.html', title:'Ресурси', text:'Документація, Strapi, JAMstack, Google Search Central, Netlify'},
  {href:'tutorials.html', title:'Туторіали', text:'Покрокові інструкції, типи контенту, шаблони, ролі, деплой'},
  {href:'blog.html', title:'Блог', text:'Headless CMS, вибір CMS, оптимізація медіа, WebP, CDN'}
];

function doSearch(q){
  const s = q.trim().toLowerCase();
  if(!s) return [];
  return SEARCH_INDEX.filter(i=> (i.title+" "+i.text).toLowerCase().includes(s));
}

function renderResults(list){
  const root = document.getElementById('search-results');
  if(!root) return;
  if(!list.length){ root.innerHTML = '<p class="muted">Нічого не знайдено</p>'; return; }
  root.innerHTML = list.map(i=>`<div class="card" style="padding:14px"><a href="${i.href}"><strong>${i.title}</strong></a><div style="color:#9aa7bd">${i.text}</div></div>`).join('');
}

(function(){
  const form = document.getElementById('search-form');
  const input = document.getElementById('search-input');
  if(!form||!input) return;
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const results = doSearch(input.value||'');
    renderResults(results);
  });
})();
