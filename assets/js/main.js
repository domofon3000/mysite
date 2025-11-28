// Вставка хедера/футера, активне посилання, простий роутер для підсвітки
const PAGES = [
  {href:'index.html',title:'Головна'},
  {href:'about.html',title:'Про CMS'},
  {href:'history.html',title:'Історія'},
  {href:'types.html',title:'Типи'},
  {href:'architecture.html',title:'Архітектура'},
  {href:'implementation.html',title:'Впровадження'},
  {href:'cases.html',title:'Кейси'},
  {href:'gallery.html',title:'Галерея'},
  {href:'media.html',title:'Медіа'},
  {href:'quiz.html',title:'Тест'},
  {href:'guestbook.html',title:'Гостьова'},
  {href:'chat.html',title:'Чат'},
  {href:'faq.html',title:'FAQ'},
  {href:'resources.html',title:'Ресурси'},
  {href:'tutorials.html',title:'Туторіали'},
  {href:'blog.html',title:'Блог'},
  {href:'contacts.html',title:'Контакти'},
  {href:'register.html',title:'Реєстрація'},
  {href:'search.html',title:'Пошук'}
];

function renderHeader(){
  const el = document.getElementById('site-header');
  if(!el) return;
  const path = location.pathname.split('/').pop() || 'index.html';
  const nav = PAGES.map(p=>`<li><a href="${p.href}" ${p.href===path?'class="active"':''}>${p.title}</a></li>`).join('');
  el.innerHTML = `
  <header class="site">
    <div class="container nav">
      <div class="brand"><span class="dot"></span><a href="index.html">CMS Learn</a></div>
      <nav><ul>${nav}</ul></nav>
    </div>
  </header>`;
}

function renderFooter(){
  const el = document.getElementById('site-footer');
  if(!el) return;
  const year = new Date().getFullYear();
  el.innerHTML = `
    <footer class="site">
      <div class="container grid" style="grid-template-columns:1fr auto;align-items:center">
        <div>
          <div class="badge">Відкрите навчання про CMS</div>
          <div style="margin-top:8px;color:#9aa7bd">© ${year} CMS Learn. Усі права захищено.</div>
        </div>
        <div class="social">
          <a href="https://instagram.com/14.ayameru.88" target="_blank" rel="noopener" aria-label="Instagram">Instagram</a>
          <a href="https://www.youtube.com/@freecodecamp" target="_blank" rel="noopener" aria-label="YouTube">YouTube</a>
          <a href="mailto:tarasukdenka@gmail.com" aria-label="Email">tarasukdenka@gmail.com</a>
        </div>
      </div>
    </footer>`;
}

function ready(fn){document.readyState!=='loading'?fn():document.addEventListener('DOMContentLoaded',fn)}
ready(()=>{renderHeader();renderFooter();});
