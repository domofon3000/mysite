// Локальний лічильник унікальних відвідувань для поточного браузера + сесій
(function(){
  const el = document.getElementById('visitor-counter');
  if(!el) return;
  const KEY = 'cms_site_visits';
  const visits = parseInt(localStorage.getItem(KEY)||'0',10)+1;
  localStorage.setItem(KEY, String(visits));
  el.textContent = visits;
})();
