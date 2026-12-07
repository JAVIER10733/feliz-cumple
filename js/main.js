/**
 * ═══════════════════════════════════════════════════════
 * MAIN.JS — Orquesta: countdown, bloqueo, confetti, quiz,
 * juego, corazones, música, toast.
 * ═══════════════════════════════════════════════════════
 */

/* ====== EDITA AQUÍ ====== */
var NAME  = 'Chocomilk';
var SINCE = new Date(2024, 0, 1);    // fecha en que empezaron a salir
var BDAY  = new Date(2026, 11, 31);  // cumpleaños: 31 de diciembre 2026
var PREVIEW = location.hash === '#probar'; // abre con #probar para ver todo desbloqueado

var REASONS = [
 ['😊','Tu sonrisa','Ilumina cualquier día gris, como faros en la noche.'],
 ['💪','Tu fortaleza','Tienes la resistencia de un motor V8.'],
 ['🎨','Tu creatividad','Haces bello todo lo que tocas.'],
 ['🤗','Tus abrazos','Mi lugar seguro, como el mejor asiento deportivo.'],
 ['🎵','Tu voz','Suena mejor que un Ferrari arrancando.'],
 ['✨','Tu forma de ser','Eres un modelo edición limitada, único.'],
 ['🧠','Tu inteligencia','Tu mente es como una ECU de F1.'],
 ['👀','Tus ojos','Brillan más que unos faros LED.'],
 ['🦋','Las mariposas','Me aceleras el corazón como en una recta.'],
 ['🛡️','Tu protección','Eres mi airbag en cada curva de la vida.'],
 ['😂','Tu humor','Tus chistes son el turbo de mi felicidad.'],
 ['🌙','Las noches juntos','Como un viaje en carretera bajo las estrellas.'],
 ['☕','Los detalles','Combustible premium que me mantiene activa.'],
 ['🎯','Tu determinación','Como un piloto en la última vuelta.'],
 ['🤝','Tu lealtad','Eres mi copiloto, siempre a mi lado.'],
 ['🌻','Tu bondad','Un faro que ilumina a todos.'],
 ['🎮','Tus pasiones','Como la velocidad máxima de un deportivo.'],
 ['🧩','Encajamos','Somos motor y transmisión, perfectos juntos.'],
 ['🚀','Mis metas','Eres el turbo que impulsa mis sueños.'],
 ['🎁','Eres un regalo','Como hallar un clásico en perfecto estado.'],
 ['🏠','Mi hogar','Contigo, cualquier lugar es mi garaje favorito.'],
 ['🔮','Nuestro futuro','Una carretera infinita llena de aventuras.'],
 ['👑','Eres mi rey','El trofeo más valioso de mi vida.'],
 ['💖','Simplemente tú','Te amo como a un clásico: sin razón, solo pasión.']
];

var SONGS = [
 ['Perfect','Ed Sheeran','Porque eres perfecto para mí.'],
 ['A Thousand Years','Christina Perri','Te amaría mil años más.'],
 ['Solamente Tú','Pablo Alborán','Solo tú haces girar mi mundo.'],
 ['Contigo','Alejandro Sanz','Quiero estar contigo en cada momento.'],
 ['Hasta el Amanecer','Nicky Jam','Mis noches favoritas son contigo.'],
 ['Te Regalo','Carlos Rivera','Te regalo mi corazón entero.']
];

var PROMISES = [
 ['🤞','Prometo escucharte siempre, como un buen copiloto.'],
 ['🛡️','Prometo ser tu refugio cuando llegue la tormenta.'],
 ['😂','Prometo hacerte reír hasta que te duela el estómago.'],
 ['🌱','Prometo crecer contigo, como un auto que evoluciona.'],
 ['🤝','Prometo tomar tu mano en cada curva peligrosa.'],
 ['👑','Prometo recordarte lo increíble que eres, mi piloto #1.'],
 ['💖','Prometo amarte con todo mi corazón, un motor sin límite.']
];

var COUPONS = [
 ['💆','1 masaje','De espalda o pies, tú eliges.'],
 ['🎬','1 noche de pelis','Tú eliges película y snacks.'],
 ['🍽️','1 cena especial','Cocinada por mí o en tu lugar favorito.'],
 ['🫂','1 abrazo infinito','Duración mínima: 5 minutos.'],
 ['🎮','1 sesión de juegos','Jugamos lo que tú quieras.'],
 ['⭐','1 deseo','Lo que pidas (dentro de lo razonable 😉).']
];

var QUIZ = [
 ['¿Qué es lo que más te gusta de tu pequeña?',['Todo, absolutamente todo',10],['Su sonrisa y forma de ser',8],['Que aguanta mis chistes',5],['Que es el amor de mi vida',10]],
 ['¿Cuánto me extrañas cuando no estamos juntos?',['Cada segundo que pasa',10],['Demasiado, es físico',8],['Un poquito, se pasa',5],['Mi alma te busca',10]],
 ['¿Qué harías si te doy un beso sorpresa?',['Devolverlo con el doble',10],['Sonreír y abrazarte',8],['Me sorprendería',5],['Pedir otro, y otro…',10]],
 ['¿Cómo defines nuestro amor en una palabra?',['Incondicional',10],['Eterno',10],['Mágico',8],['Bonito',5]],
 ['¿Listo para muchos años más juntos?',['Toda la vida y más',10],['Por supuesto, mi pequeña',10],['Claro que sí',8],['Envejecer contigo',10]]
];
/* ======================== */

function $(id){return document.getElementById(id)}
function two(n){return String(n).padStart(2,'0')}
function card(ic,t,p){return '<div class="card"><div class="ic">'+ic+'</div><h3>'+t+'</h3><p>'+p+'</p></div>'}

var toastTimer;
function toast(t){var e=$('toast');e.textContent=t;e.classList.add('on');clearTimeout(toastTimer);toastTimer=setTimeout(function(){e.classList.remove('on')},2600)}

/* RENDER ESTÁTICO */
$('reasons').innerHTML = REASONS.map(function(r){return card(r[0],r[1],r[2])}).join('');
$('songs').innerHTML   = SONGS.map(function(s){return card('🎵',s[0],s[1]+' — '+s[2])}).join('');
$('prom').innerHTML    = PROMISES.map(function(p){return '<div class="item"><span>'+p[0]+'</span><p>'+p[1]+'</p></div>'}).join('');
$('coupons').innerHTML = COUPONS.map(function(c){return card(c[0],'Vale por '+c[1],c[2])}).join('');

/* BLOQUEO / DESBLOQUEO */
function unlocked(){return PREVIEW || Date.now() >= BDAY.getTime()}

/* COUNTDOWN + CONTADOR DE AMOR */
var celebrated = false;
function tick(){
  var now = Date.now(), left = BDAY.getTime() - now;
  if(unlocked()){
    $('cd').classList.add('hide');
    document.body.classList.add('bday');
    $('tag').textContent = 'Hoy es tu día';
    $('ttl').textContent = '¡Feliz cumpleaños, '+NAME+'!';
    $('sub').textContent = 'Todo esto es para ti. Ábrelo con calma, tu pequeña lo hizo con amor.';
    $('msg').classList.remove('locked');
    $('gp').textContent = 'Toca el regalo para abrirlo 🎁';
    if(!celebrated){celebrated = true; confetti(160);}
  }else{
    var s = Math.floor(left/1000);
    $('d').textContent = Math.floor(s/86400);
    $('h').textContent = two(Math.floor(s%86400/3600));
    $('m').textContent = two(Math.floor(s%3600/60));
    $('s').textContent = two(s%60);
  }
  var t = Math.floor((now - SINCE.getTime())/1000);
  $('love').textContent = 'Celebrando juntos: '+Math.floor(t/31536000)+' años, '+
    Math.floor(t%31536000/86400)+' días, '+two(Math.floor(t%86400/3600))+':'+
    two(Math.floor(t%3600/60))+':'+two(t%60);
}
tick(); setInterval(tick,1000);

/* QUIZ */
var qi=0, score=0;
function quiz(){
  var q = QUIZ[qi];
  $('qb').style.width = (qi/QUIZ.length*100)+'%';
  $('qq').textContent = q[0];
  $('qo').innerHTML = q.slice(1).map(function(o){return '<button data-v="'+o[1]+'">'+o[0]+'</button>'}).join('');
}
$('qo').addEventListener('click',function(e){
  var b = e.target.closest('button'); if(!b) return;
  if(b.id==='qr'){qi=0;score=0;quiz();return;}
  score += +b.dataset.v; qi++;
  if(qi<QUIZ.length){quiz();return;}
  $('qb').style.width='100%';
  var pct = Math.round(score/(QUIZ.length*10)*100);
  $('qq').textContent = 'Resultado: '+pct+'% de amor 💖';
  $('qo').innerHTML = '<button id="qr">Repetir test</button>';
  confetti(60);
});
quiz();

/* REGALO */
$('gift').onclick = function(){
  if(!unlocked()){var g=$('gift');g.classList.remove('shake');void g.offsetWidth;g.classList.add('shake');toast('Se abre el 31 de diciembre 🎁');return;}
  $('gift').classList.add('hide');
  $('coupons').classList.remove('hide');
  confetti(100);
};

/* JUEGO */
var no=$('no');
function run(){
  var w=Math.min(innerWidth-80,260), x=(Math.random()-.5)*w, y=(Math.random()-.5)*120;
  no.style.transform='translate('+x+'px,'+y+'px)';
}
no.addEventListener('pointerenter',run);
no.addEventListener('click',function(e){e.preventDefault();run();});
$('yes').onclick=function(){$('gq').classList.add('hide');$('gok').classList.remove('hide');confetti(120);};

/* BESO */
$('kiss').onclick=function(){toast('💋 Beso virtual enviado a '+NAME+'. Te amo.');confetti(40);};

/* MÚSICA */
(function(){
  var btn=$('musicToggle'), audio=$('bgMusic');
  if(!btn||!audio) return;
  btn.addEventListener('click',function(){
    if(audio.paused){audio.play().catch(function(){});btn.classList.add('playing');btn.setAttribute('aria-pressed','true');}
    else{audio.pause();btn.classList.remove('playing');btn.setAttribute('aria-pressed','false');}
  });
})();

/* CONFETTI */
var cv=$('cv'), cx=cv.getContext('2d'), ps=[], running=false;
function size(){cv.width=innerWidth;cv.height=innerHeight;}
size(); addEventListener('resize',size);
function confetti(n){
  var cols=['#991930','#c42a47','#dae0ec','#fff','#ff6b86'];
  for(var i=0;i<n;i++)ps.push({x:innerWidth/2,y:innerHeight/3,vx:(Math.random()-.5)*14,vy:Math.random()*-12-2,r:Math.random()*5+3,c:cols[i%cols.length],l:120+Math.random()*60});
  if(!running){running=true;loop();}
}
function loop(){
  cx.clearRect(0,0,cv.width,cv.height);
  ps=ps.filter(function(p){return p.l>0;});
  ps.forEach(function(p){p.x+=p.vx;p.y+=p.vy;p.vy+=.25;p.l--;cx.fillStyle=p.c;cx.fillRect(p.x,p.y,p.r,p.r*1.6);});
  if(ps.length)requestAnimationFrame(loop);else running=false;
}

/* CORAZONES CAYENDO */
setInterval(function(){
  var h=document.createElement('div');
  h.className='fall';
  h.textContent=['💖','💗','🌹'][Math.floor(Math.random()*3)];
  h.style.left=Math.random()*100+'vw';
  h.style.fontSize=(14+Math.random()*16)+'px';
  h.style.animationDuration=(6+Math.random()*5)+'s';
  document.body.appendChild(h);
  setTimeout(function(){h.remove();},11000);
},1400);