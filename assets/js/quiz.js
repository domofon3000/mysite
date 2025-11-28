// Тест 12 питань про CMS, збереження результату у localStorage
const QUIZ = [
  {q:'Що таке CMS?', a:['Система керування контентом','Мова програмування','База даних'], c:0},
  {q:'Яка з наведених є headless CMS?', a:['WordPress','Strapi','Joomla'], c:1},
  {q:'Яку роль виконує шаблон у CMS?', a:['Зберігає дані','Визначає вигляд сторінок','Створює БД'], c:1},
  {q:'Що таке плагін?', a:['Розширення функціоналу','Тема оформлення','Панель навігації'], c:0},
  {q:'Яку БД часто використовують із CMS?', a:['SQLite','MongoDB','MySQL'], c:2},
  {q:'Headless CMS віддає контент через...', a:['FTP','API','SSH'], c:1},
  {q:'Який підхід є mobile-first?', a:['Спершу десктоп','Спершу мобільний','Тільки планшет'], c:1},
  {q:'Що таке SEO?', a:['Оптимізація для пошуковиків','Захист сервера','Кеш браузера'], c:0},
  {q:'CDN використовується для...', a:['Балансування БД','Швидкої доставки контенту','Резервного копіювання'], c:1},
  {q:'Git — це...', a:['Система контролю версій','Веб-сервер','Фреймворк'], c:0},
  {q:'Netlify — це...', a:['Хостинг для статичних сайтів','IDE','СУБД'], c:0},
  {q:'Яка розмітка визначає медіа-запити?', a:['@font-face','@media','@import'], c:1}
];

(function(){
  const root = document.getElementById('quiz-root');
  if(!root) return;
  let answers = Array(QUIZ.length).fill(null);
  root.innerHTML = QUIZ.map((item,idx)=>{
    const opts = item.a.map((opt,i)=>`<label><input type="radio" name="q${idx}" value="${i}"> ${opt}</label>`).join('<br>');
    return `<div class="card" style="padding:14px"><strong>${idx+1}. ${item.q}</strong><div style="margin-top:8px">${opts}</div></div>`;
  }).join('') + `<button class="btn" id="quiz-submit" style="margin-top:12px">Здати</button><div id="quiz-result" style="margin-top:10px"></div>`;

  root.addEventListener('change', (e)=>{
    const t = e.target; if(t && t.name && t.value){
      const idx = parseInt(t.name.replace('q',''),10); answers[idx]=parseInt(t.value,10);
    }
  });

  document.getElementById('quiz-submit').addEventListener('click', ()=>{
    let score=0; QUIZ.forEach((it,i)=>{ if(answers[i]===it.c) score++; });
    const percent = Math.round(100*score/QUIZ.length);
    localStorage.setItem('cms_quiz_best', String(Math.max(percent, parseInt(localStorage.getItem('cms_quiz_best')||'0',10))));
    document.getElementById('quiz-result').innerHTML = `<div class="alert">Результат: ${score}/${QUIZ.length} (${percent}%). Найкращий: ${localStorage.getItem('cms_quiz_best')}%.</div>`;
  });
})();
