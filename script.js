// ===== Floating particle canvas =====
const canvas = document.getElementById('canvasBg');
const ctx = canvas.getContext('2d');
let W = canvas.width = window.innerWidth;
let H = canvas.height = window.innerHeight;

window.addEventListener('resize', ()=>{ W=canvas.width=window.innerWidth; H=canvas.height=window.innerHeight; });

const particles = [];
const particleCount = 80;

for(let i=0;i<particleCount;i++){
  particles.push({
    x: Math.random()*W,
    y: Math.random()*H,
    radius: Math.random()*3+1,
    dx: (Math.random()-0.5)*0.2,
    dy: (Math.random()-0.5)*0.2,
    alpha: Math.random()*0.6+0.3
  });
}

function drawParticles(){
  ctx.clearRect(0,0,W,H);
  particles.forEach(p=>{
    ctx.beginPath();
    ctx.arc(p.x,p.y,p.radius,0,Math.PI*2);
    ctx.fillStyle = `rgba(255,235,200,${p.alpha})`;
    ctx.fill();
    // move
    p.x += p.dx;
    p.y += p.dy;
    // wrap around edges
    if(p.x>W) p.x=0;
    if(p.x<0) p.x=W;
    if(p.y>H) p.y=0;
    if(p.y<0) p.y=H;
  });
  requestAnimationFrame(drawParticles);
}
drawParticles();
/// ===== Quotes ======
const quoteText = document.getElementById('quoteText');
const newQuoteBtn = document.getElementById('newQuote');
const saveQuoteBtn = document.getElementById('saveQuote');
const savedQuotesEl = document.getElementById('savedQuotes');

const quotes = [
  "Breathe — artistry happens within the pause.",
  "Soft colors, strong heart.",
  "Your small rituals are revolution.",
  "Let your day be painted with tiny wonders.",
  "Gentle steps, colorful progress.",
  "You are a canvas of gentle strength.",
  "Collect soft moments like wildflowers."
];

function randomQuote(){ return quotes[Math.floor(Math.random()*quotes.length)]; }
newQuoteBtn?.addEventListener('click', ()=> {
  quoteText.textContent = randomQuote();
  gsap.fromTo('#quoteText', {y:8,opacity:0}, {y:0,opacity:1, duration:0.6});
});

// Save/load quotes
function loadSavedQuotes(){
  const arr = JSON.parse(localStorage.getItem('pv_savedQuotes')||'[]');
  savedQuotesEl.innerHTML = '';
  arr.forEach((q, i)=> {
    const chip = document.createElement('div');
    chip.className = 'chip';
    chip.textContent = q;
    chip.style.padding = '6px 10px';
    chip.style.borderRadius = '10px';
    chip.style.background = 'linear-gradient(135deg,#fff6e7,#f3f1e7)';
    chip.style.fontSize='0.9rem';
    chip.style.color='#6b4f3c';
    chip.style.boxShadow='0 6px 18px rgba(0,0,0,0.04)';
    savedQuotesEl.appendChild(chip);
  });
}
saveQuoteBtn?.addEventListener('click', ()=>{
  let arr = JSON.parse(localStorage.getItem('pv_savedQuotes')||'[]');
  arr.unshift(quoteText.textContent || randomQuote());
  arr = arr.slice(0,12);
  localStorage.setItem('pv_savedQuotes', JSON.stringify(arr));
  loadSavedQuotes();
});
loadSavedQuotes();

// ===== Mood ======
const moodMsg = document.getElementById('moodMsg');
const moodHistoryEl = document.getElementById('moodHistory');
const moodBtns = document.querySelectorAll('.mood-btn');
const undoMood = document.getElementById('undoMood');

function loadMoodHistory(){
  const m = JSON.parse(localStorage.getItem('pv_mood')||'[]');
  moodHistoryEl.innerHTML = '';
  m.forEach(item=>{
    const el = document.createElement('div');
    el.style.padding='8px';
    el.style.borderRadius='8px';
    el.style.background='linear-gradient(135deg,#f8f1e7,#f0e4d6)';
    el.style.margin='6px 0';
    el.textContent = `${item.mood} — ${new Date(item.date).toLocaleDateString()}`;
    moodHistoryEl.appendChild(el);
  });
}
moodBtns.forEach(b=>{
  b.addEventListener('click', ()=>{
    moodMsg.textContent = `You feel ${b.dataset.mood}`;
    let arr = JSON.parse(localStorage.getItem('pv_mood')||'[]');
    arr.unshift({mood:b.dataset.mood, date:Date.now()});
    arr = arr.slice(0,15);
    localStorage.setItem('pv_mood', JSON.stringify(arr));
    loadMoodHistory();
  });
});
undoMood?.addEventListener('click', ()=>{
  let arr = JSON.parse(localStorage.getItem('pv_mood')||'[]');
  arr.shift();
  localStorage.setItem('pv_mood', JSON.stringify(arr));
  loadMoodHistory();
  moodMsg.textContent = 'No mood selected yet';
});
loadMoodHistory();

// ===== Spirituality Gallery =====
const spiritualStrip = document.getElementById('spiritualStrip');
const prevS = document.getElementById('prevS');
const nextS = document.getElementById('nextS');

const spiritCards = [
  { title: "Morning Meditation", bg: "img1.jpg" },
  { title: "Peaceful Yoga", bg: "img2.jpg" },
  { title: "Chanting Bliss", bg: "img3.jpg" },
];

function renderSpirituality(){
  spiritualStrip.innerHTML = '';
  spiritCards.forEach(c=>{
    const card = document.createElement('div');
    card.className = 'spirit-card';
    card.style.background = `url('${c.bg}')`;
    card.innerHTML = `<div>${c.title}</div>`;
    spiritualStrip.appendChild(card);
  });
}
renderSpirituality();

nextS?.addEventListener('click', ()=> spiritualStrip.scrollBy({left:280, behavior:'smooth'}));
prevS?.addEventListener('click', ()=> spiritualStrip.scrollBy({left:-280, behavior:'smooth'}));
moodMsg.style.color = '#3f2f11ff'; // light beige
moodMsg.style.fontWeight = '600';
moodMsg.style.color = '#211a0cff';
moodMsg.style.fontWeight = '600';
