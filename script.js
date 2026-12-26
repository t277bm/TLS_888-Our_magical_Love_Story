const progress=document.querySelector('#progress');
const reveals=document.querySelectorAll('.reveal');
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.14});
reveals.forEach(el=>observer.observe(el));
const photos=document.querySelectorAll('.visual img');
function scrollEffects(){
 const max=document.documentElement.scrollHeight-innerHeight;
 progress.style.width=(max>0?scrollY/max*100:0)+'%';
 photos.forEach(img=>{const r=img.getBoundingClientRect();const d=(r.top+r.height/2-innerHeight/2)/innerHeight;const s=1.07+Math.max(-.02,Math.min(.05,(.5-Math.abs(d))*.07));img.style.transform=`scale(${s})`});
}
addEventListener('scroll',scrollEffects,{passive:true});addEventListener('resize',scrollEffects);scrollEffects();
const audio=document.querySelector('#music'),button=document.querySelector('#musicButton');audio.src='music.mp3';
button.addEventListener('click',async()=>{if(audio.paused){try{await audio.play();button.innerHTML='♫ <span>Выключить</span>'}catch(e){button.innerHTML='♫ <span>Добавьте music.mp3</span>'}}else{audio.pause();button.innerHTML='♫ <span>Музыка</span>'}});
