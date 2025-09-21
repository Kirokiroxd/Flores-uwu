// Animaciones de brillitos
const keyframes = [
  { transform: 'translateY(0) scale(1)', opacity: 0.6 },
  { transform: 'translateY(-8px) scale(1.2)', opacity: 1 },
  { transform: 'translateY(0) scale(1)', opacity: 0.6 }
];
document.querySelectorAll('.sparkle').forEach((el,i)=>{
  el.animate(keyframes, { duration: 3000 + i*600, iterations: Infinity, easing: 'ease-in-out' });
});

// audio controls
const audio = document.getElementById('audio');
const playBtn = document.getElementById('playBtn');
const progressFill = document.querySelector('#progress > i');
const timeLabel = document.getElementById('time');

function formatTime(t){
  if(isNaN(t)) return '0:00';
  const m = Math.floor(t/60);
  const s = Math.floor(t%60).toString().padStart(2,'0');
  return m+':'+s;
}

playBtn.addEventListener('click', ()=>{
  if(audio.paused){
    audio.play().catch(()=>{});
    playBtn.textContent = '❚❚';
  }else{
    audio.pause();
    playBtn.textContent = '►';
  }
});


audio.addEventListener('timeupdate', ()=>{
  const pct = (audio.currentTime / (audio.duration || 1)) * 100;
  progressFill.style.width = pct + '%';
  timeLabel.textContent = formatTime(audio.currentTime);
});

document.getElementById('progress').addEventListener('click', (e)=>{
  const rect = e.currentTarget.getBoundingClientRect();
  const pct = (e.clientX - rect.left) / rect.width;
  audio.currentTime = pct * (audio.duration || 0);
});
// Selector de canciones
const songButtons = document.querySelectorAll('.songBtn');

songButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const newSrc = btn.getAttribute('data-src');
    audio.src = newSrc;      // cambiar la canción
    audio.play().catch(()=>{}); // reproducir automáticamente
    playBtn.textContent = '❚❚'; // actualizar botón
  });
});

// sunflower sway animation
const svgns = document.querySelector('svg');
if(svgns){
  const uses = svgns.querySelectorAll('use[href="#sunflower"]');
  uses.forEach((u,i)=>{
    const delay = i*300;
    setTimeout(()=>{
      u.animate([
        { transform: 'translateY(0) rotate(0deg)' },
        { transform: 'translateY(-8px) rotate(1.5deg)' },
        { transform: 'translateY(0) rotate(0deg)' }
      ], { duration: 3000 + (i*200), iterations: Infinity, easing: 'ease-in-out' });
    }, delay);
  });
}
// Generar un campo de girasoles
const cluster = document.getElementById('flowersCluster');
const totalFlowers = 25; // número total de flores a añadir

for(let i = 0; i < totalFlowers; i++){
  // Crear grupo para cada flor
  const flowerGroup = document.createElementNS("http://www.w3.org/2000/svg", "g");

  const flower = document.createElementNS("http://www.w3.org/2000/svg", "use");
  flower.setAttribute("href", "#sunflower");
  flowerGroup.appendChild(flower);

  // posiciones aleatorias dentro del "campo"
  const x = Math.random() * 1200 - 600; // -600 a 600
const y = Math.random() * 200 - 50;   // -50 a 150


  const scale = 0.6 + Math.random() * 0.7; // tamaño aleatorio entre 0.6 y 1.3


 // posición base del grupo
  flowerGroup.setAttribute("transform", `translate(${x},${y}) scale(${scale})`);
  cluster.appendChild(flowerGroup);

  // Animación de sway solo con rotación
  const swayAngle = Math.random() * 2; // ángulo aleatorio para balanceo
  const swayDuration = 3000 + Math.random() * 2000;

  flower.animate([
    { transform: 'rotate(0deg)' },
    { transform: `rotate(${swayAngle}deg)` },
    { transform: 'rotate(0deg)' }
  ], { duration: swayDuration, iterations: Infinity, easing: 'ease-in-out' });
}



console.log(' Para usar tu música: reemplaza "music.mp3" en la etiqueta <audio> por tu archivo .mp3');
