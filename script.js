const progress=document.querySelector('#progress');
const reveals=document.querySelectorAll('.reveal');
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.05});
reveals.forEach(el=>observer.observe(el));
const photos=document.querySelectorAll('.visual img');
function scrollEffects(){
 const max=document.documentElement.scrollHeight-innerHeight;
 progress.style.width=(max>0?scrollY/max*100:0)+'%';
 photos.forEach(img=>{const r=img.getBoundingClientRect();const d=(r.top+r.height/2-innerHeight/2)/innerHeight;const s=1.07+Math.max(-.02,Math.min(.05,(.5-Math.abs(d))*.07));img.style.transform=`scale(${s})`});
}
addEventListener('scroll',scrollEffects,{passive:true});addEventListener('resize',scrollEffects);scrollEffects();
const audio=document.querySelector('#music'),button=document.querySelector('#musicButton');audio.src='music.mp3';
const playMusic=()=>audio.play();
audio.addEventListener('play',()=>{button.innerHTML='♫ <span>Выключить</span>'});
audio.addEventListener('pause',()=>{button.innerHTML='♫ <span>Включить</span>'});
button.addEventListener('click',()=>{if(audio.paused)playMusic().catch(()=>{});else audio.pause()});


// Тап по фото открывает его на весь экран
const lightbox=document.createElement('dialog');lightbox.className='lightbox';
const big=document.createElement('img');lightbox.append(big);document.body.append(lightbox);
lightbox.addEventListener('click',e=>{if(e.target.tagName!=='VIDEO')lightbox.close()});
document.addEventListener('click',e=>{
 const img=e.target.closest('.visual img,.polaroid img,.slot img');
 if(img){big.src=img.src;big.alt=img.alt;lightbox.showModal();return}
 if(e.target.closest('a,button,dialog,.clip'))return;
 // Тап в любом другом месте — сердечко
 const h=document.createElement('span');h.className='tap-heart';h.textContent='♡';
 h.style.left=(e.clientX-9)+'px';h.style.top=(e.clientY-18)+'px';
 document.body.append(h);setTimeout(()=>h.remove(),1000);
});

// Видео: играют без звука, пока видны; по тапу открываются со звуком
const player=document.createElement('video');player.controls=true;player.playsInline=true;
const closeButton=document.createElement('button');closeButton.className='close';closeButton.textContent='✕';
let resumeMusic=false;
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const watcher=new IntersectionObserver(list=>list.forEach(e=>{if(e.isIntersecting)e.target.play().catch(()=>{});else e.target.pause()}),{threshold:.5});
 document.querySelectorAll('.clip video').forEach(v=>watcher.observe(v));
}
document.querySelectorAll('.clip').forEach(c=>c.addEventListener('click',()=>{
 resumeMusic=!audio.paused;audio.pause();
 player.src=c.querySelector('video').src;big.style.display='none';lightbox.append(player,closeButton);
 lightbox.showModal();player.play().catch(()=>{});
}));
lightbox.addEventListener('close',()=>{
 if(!player.isConnected)return;
 player.pause();player.remove();closeButton.remove();big.style.display='';
 if(resumeMusic)audio.play();
});

// Финальный вопрос: показать номер и заставить «Нет» убегать
const yesButton = document.querySelector('.answer-yes');
const noButton = document.querySelector('.answer-no');
const callCaption = document.querySelector('.call-caption');

yesButton?.addEventListener('click', () => {
  const scene = document.querySelector('.success-scene');
  const question = document.querySelector('.answer-question');
  const buttons = document.querySelector('.answer-buttons');
  const noTease = document.querySelector('.no-tease');

  if (!scene) return;

  if (noTease) noTease.hidden = true;

  question.hidden = true;
  buttons.hidden = true;
  noButton?.classList.remove('is-running');

  scene.hidden = false;

  window.scrollTo({
    top: scene.getBoundingClientRect().top + window.scrollY - 100,
    behavior: 'smooth'
  });

  const symbols = ['♡', '♥', '✿', '❀', '✧'];

  for (let i = 0; i < 65; i++) {
    const particle = document.createElement('span');
    particle.className = 'romantic-particle';
    particle.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    particle.style.left = Math.random() * 100 + 'vw';
    particle.style.animationDuration = (3 + Math.random() * 4) + 's';
    particle.style.animationDelay = Math.random() * 2 + 's';
    particle.style.fontSize = (12 + Math.random() * 18) + 'px';
    document.body.appendChild(particle);
    particle.addEventListener('animationend', () => particle.remove());
  }
});

if (noButton) {
  const noTease = document.querySelector('.no-tease');

  const moveNoButton = () => {
    if (noTease) noTease.hidden = false;

    const maxX = Math.max(0, window.innerWidth - noButton.offsetWidth - 24);
    const maxY = Math.max(0, window.innerHeight - noButton.offsetHeight - 24);

    noButton.classList.add('is-running');
    noButton.style.left = (12 + Math.random() * maxX) + 'px';
    noButton.style.top = (12 + Math.random() * maxY) + 'px';
  };

  noButton.addEventListener('mouseenter', moveNoButton);

  noButton.addEventListener('touchstart', e => {
    e.preventDefault();
    moveNoButton();
  }, { passive: false });

  noButton.addEventListener('click', e => {
    e.preventDefault();
    moveNoButton();
  });
}

// Секретное послание для Саи
const secretButton = document.querySelector('.secret-surprise');
const secretMessage = document.querySelector('.secret-message');

secretButton?.addEventListener('click', () => {
  const isOpen = !secretMessage.hidden;

  secretMessage.hidden = isOpen;
  secretButton.setAttribute('aria-expanded', String(!isOpen));
  secretButton.textContent = isOpen ? '♡' : '♥';
});

// Романтический дождь из лепестков
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const petalLayer = document.createElement('div');
  petalLayer.className = 'petal-layer';
  petalLayer.setAttribute('aria-hidden', 'true');
  document.body.appendChild(petalLayer);

  for (let i = 0; i < 12; i++) {
    const petal = document.createElement('span');
    petal.className = 'petal';

    petal.style.left = Math.random() * 100 + 'vw';
    petal.style.animationDuration = (12 + Math.random() * 12) + 's';
    petal.style.animationDelay = (-Math.random() * 24) + 's';
    petal.style.setProperty(
      '--drift',
      (Math.random() * 160 - 80) + 'px'
    );

    const size = 8 + Math.random() * 8;
    petal.style.width = size + 'px';
    petal.style.height = size * 1.5 + 'px';

    petalLayer.appendChild(petal);
  }
}





// Живой таймер (по времени Бишкека, UTC+6)
const counters = [['daysMet', '2024-10-02'], ['daysTalk', '2026-01-01'], ['daysOfficial', '2026-05-29']];
const pad = n => String(n).padStart(2, '0');
const tick = () => counters.forEach(([id, start]) => {
  const days = document.getElementById(id);
  const time = document.getElementById(id + 'Time');
  if (!days || !time) return;
  const sec = Math.floor((Date.now() - Date.parse(start + 'T00:00:00+06:00')) / 1000);
  days.textContent = Math.floor(sec / 86400);
  time.textContent = `${pad(Math.floor(sec / 3600) % 24)}:${pad(Math.floor(sec / 60) % 60)}:${pad(sec % 60)}`;
});
tick();
setInterval(tick, 1000);

// Замок на входе (уютный эффект, а не настоящая защита)
const lock = document.getElementById('lock');
if (lock) {
  const input = document.getElementById('lockInput');
  const unlock = () => {
    lock.remove();
    document.documentElement.classList.remove('locked');
    // Музыка включается сама. Если браузер не даёт, то с первого касания
    playMusic().catch(() => {
      document.addEventListener('click', e => {
        if (!e.target.closest('#musicButton, .clip') && audio.paused) playMusic().catch(() => {});
      }, { once: true });
    });
  };
  document.getElementById('lockForm').addEventListener('submit', e => {
    e.preventDefault();
    if (input.value === '888') return unlock();
    input.value = '';
    document.getElementById('lockError').textContent = 'Не тот код, попробуй ещё 🙈';
  });
  // Каждое открытие или обновление начинается сначала: замок и верх страницы
  history.scrollRestoration = 'manual';
  if (location.hash) history.replaceState(null, '', location.pathname + location.search);
  scrollTo(0, 0);
  document.documentElement.classList.add('locked');
  addEventListener('pageshow', e => { if (e.persisted) location.reload(); });
}

// Квиз: первый вариант в каждом списке — правильный, на экране порядок перемешивается
const quiz = [
  ['Где была наша первая встреча?', ['Аудитория 3/217', 'На лестнице', 'На остановке', 'На нетворкинге']],
  ['Когда началось наше общение?', ['01.01.26', '02.10.24', '14.02.26', '29.05.26']],
  ['Куда мы поехали на второй встрече?', ['В Чункурчак', 'На Иссык-Куль', 'В Ала-Арчу', 'В кино']],
  ['Когда начались наши отношения?', ['29.05.26', '08.03.26', '13.01.26', '20.01.26']],
  ['Что мы сделали в этот день?', ['Подписали договор', 'Купили айфон', 'Сходили на концерт Крида', 'Вкусно покушали']],
];
const quizOptions = document.getElementById('quizOptions');
if (quizOptions) {
  const step = document.getElementById('quizStep');
  const question = document.getElementById('quizQuestion');
  const reply = document.getElementById('quizReply');
  const addButton = (text, onClick) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = text;
    b.addEventListener('click', () => onClick(b));
    quizOptions.append(b);
  };
  const show = n => {
    quizOptions.replaceChildren();
    reply.textContent = '';
    if (n === quiz.length) {
      step.textContent = '♡';
      question.textContent = 'Ты помнишь всё!';
      reply.textContent = 'Твой приз: большие обнимашки и поцелуй. Получить лично 💋';
      addButton('Пройти ещё раз', () => show(0));
      return;
    }
    const [text, answers] = quiz[n];
    step.textContent = `${n + 1} из ${quiz.length}`;
    question.textContent = text;
    [...answers].sort(() => Math.random() - 0.5).forEach(answer => addButton(answer, b => {
      if (answer !== answers[0]) {
        b.classList.add('wrong');
        reply.textContent = 'Не-а, попробуй ещё 🙈';
        return;
      }
      b.classList.add('right');
      reply.textContent = 'Верно ♡';
      quizOptions.querySelectorAll('button').forEach(x => (x.disabled = true));
      setTimeout(() => show(n + 1), 900);
    }));
  };
  show(0);
}
