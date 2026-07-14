// Starfield
const canvas = document.getElementById('stars');
let ctx;
if (canvas) {
  ctx = canvas.getContext('2d');
  function resize(){
    canvas.width = window.innerWidth;
    // use viewport height so canvas covers visible area reliably
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);
  let stars = Array.from({length:180}, ()=>({
    x: Math.random()*canvas.width,
    y: Math.random()*canvas.height,
    r: Math.random()*1.4+0.3,
    a: Math.random()*Math.PI*2,
    s: Math.random()*0.015+0.003
  }));
  function drawStars(){
    if(!ctx) return;
    ctx.clearRect(0,0,canvas.width,canvas.height);
    stars.forEach(st=>{
      st.a += st.s;
      const alpha = (Math.sin(st.a)+1)/2 * 0.8 + 0.1;
      ctx.beginPath();
      ctx.arc(st.x, st.y, st.r, 0, Math.PI*2);
      ctx.fillStyle = `rgba(244,236,223,${alpha})`;
      ctx.fill();
    });
    requestAnimationFrame(drawStars);
  }
  drawStars();
}

// Floating petals
const petalsContainer = document.getElementById('petals');
const petalChars = ['♥','❀','✿'];
if (petalsContainer) {
  for(let i=0;i<16;i++){
    const p = document.createElement('div');
    p.className='petal';
    p.textContent = petalChars[Math.floor(Math.random()*petalChars.length)];
    p.style.left = Math.random()*100+'vw';
    p.style.fontSize = (10+Math.random()*14)+'px';
    p.style.animationDuration = (8+Math.random()*10)+'s';
    p.style.animationDelay = (Math.random()*10)+'s';
    p.style.opacity = 0.4+Math.random()*0.4;
    petalsContainer.appendChild(p);
  }
}

// Day counter (dynamic from a start date)
const startDate = new Date('2022-05-12T00:00:00');
const dayEl = document.getElementById('dayCount');
const monthEl = document.getElementById('monthCount');
const hourEl = document.getElementById('hourCount');
function updateCounter(){
  const now = new Date();
  const diffMs = now - startDate;
  const days = Math.floor(diffMs / (1000*60*60*24));
  const hours = Math.floor(diffMs / (1000*60*60));
  const months = Math.floor(days/30.44);
  if(dayEl) dayEl.textContent = days.toLocaleString('id-ID');
  if(monthEl) monthEl.textContent = months;
  if(hourEl) hourEl.textContent = hours.toLocaleString('id-ID');
}
updateCounter();

// Album scroll
function scrollAlbum(dir){
  const track = document.getElementById('albumTrack');
  if(track) track.scrollBy({left: dir*220, behavior:'smooth'});
}

// Nav active link on scroll
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.navlinks a');
window.addEventListener('scroll', ()=>{
  let current='';
  sections.forEach(sec=>{
    const top = sec.offsetTop - 120;
    if(window.scrollY >= top) current = sec.getAttribute('id');
  });
  navLinks.forEach(a=>{
    a.classList.remove('active');
    if(a.getAttribute('href') === '#'+current) a.classList.add('active');
  });
});

// Modal surprise
const overlay = document.getElementById('modalOverlay');
const surpriseBtn = document.getElementById('surpriseBtn');
const readLetterBtn = document.getElementById('readLetterBtn');
const modalClose = document.getElementById('modalClose');
const modalCloseBtn = document.getElementById('modalCloseBtn');
function openModal(){ if(overlay) overlay.classList.add('show'); }
function closeModal(){ if(overlay) overlay.classList.remove('show'); }
if(surpriseBtn) surpriseBtn.addEventListener('click', openModal);
if(readLetterBtn) readLetterBtn.addEventListener('click', openModal);
if(modalClose) modalClose.addEventListener('click', closeModal);
if(modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
if(overlay) overlay.addEventListener('click', (e)=>{ if(e.target===overlay) closeModal(); });

// QR mode
const qrBtn = document.getElementById('qrBtn');
const qrOverlay = document.getElementById('qrOverlay');
const qrClose = document.getElementById('qrClose');
const qrImage = document.getElementById('qrImage');
const qrUrl = document.getElementById('qrUrl');
function openQr(){
  if(qrOverlay) qrOverlay.classList.add('show');
}
function closeQr(){
  if(qrOverlay) qrOverlay.classList.remove('show');
}
function generateQr(value){
  if(!qrImage || !qrUrl) return;
  const encoded = encodeURIComponent(value);
  qrImage.src = `https://api.qrserver.com/v1/create-qr-code/?size=280x280&data=${encoded}`;
  qrUrl.textContent = value;
}
if(qrBtn) qrBtn.addEventListener('click', ()=>{
  const pageUrl = window.location.href;
  generateQr(pageUrl);
  openQr();
});
if(qrClose) qrClose.addEventListener('click', closeQr);
if(qrOverlay) qrOverlay.addEventListener('click', (e)=>{ if(e.target===qrOverlay) closeQr(); });

// Audio music player toggle
const playBtn = document.getElementById('playBtn');
const musicBtn = document.getElementById('musicBtn');
const bgMusic = document.getElementById('bgMusic');
let playing = false;
function updatePlayer(){
  const icon = playing ? '⏸' : '▶';
  if(playBtn) playBtn.textContent = icon;
  if(musicBtn) musicBtn.textContent = icon;
}
function setPlaying(state){
  playing = state;
  updatePlayer();
}
function togglePlay(){
  if(!bgMusic) return;
  if(playing){
    bgMusic.pause();
  } else {
    const playPromise = bgMusic.play();
    if(playPromise && typeof playPromise.then === 'function'){
      playPromise.catch(()=>{});
    }
  }
}
if(bgMusic){
  bgMusic.addEventListener('play', ()=> setPlaying(true));
  bgMusic.addEventListener('pause', ()=> setPlaying(false));
  bgMusic.addEventListener('ended', ()=> setPlaying(false));
}
updatePlayer();
if(playBtn) playBtn.addEventListener('click', togglePlay);
if(musicBtn) musicBtn.addEventListener('click', togglePlay);