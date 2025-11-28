// Проста валідація форми реєстрації + локальне збереження
(function(){
  const form = document.getElementById('register-form');
  const msg = document.getElementById('register-msg');
  if(!form||!msg) return;
  form.addEventListener('submit',(e)=>{
    e.preventDefault();
    const fd=new FormData(form);
    const name=(fd.get('name')||'').toString().trim();
    const email=(fd.get('email')||'').toString().trim();
    const pass=(fd.get('password')||'').toString();
    const conf=(fd.get('confirm')||'').toString();
    if(!name||!email||!pass||!conf){ msg.innerHTML='<div class="alert">Заповніть усі поля.</div>'; return; }
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){ msg.innerHTML='<div class="alert">Некоректний email.</div>'; return; }
    if(pass.length<6){ msg.innerHTML='<div class="alert">Пароль має містити щонайменше 6 символів.</div>'; return; }
    if(pass!==conf){ msg.innerHTML='<div class="alert">Паролі не співпадають.</div>'; return; }
    const KEY='cms_users';
    const users=JSON.parse(localStorage.getItem(KEY)||'[]');
    if(users.some(u=>u.email===email)){ msg.innerHTML='<div class="alert">Користувач з таким email уже існує.</div>'; return; }
    users.push({name,email,createdAt:Date.now()});
    localStorage.setItem(KEY, JSON.stringify(users));
    msg.innerHTML='<div class="alert" style="background:#13233a;border-color:#1d4ed8;color:#c7d2fe">Успішно зареєстровано!</div>';
    form.reset();
  });
})();
