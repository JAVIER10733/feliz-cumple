/**
 * ═══════════════════════════════════════════════════════
 * CARROS.JS: 9 carros con carta + imagen (usa <dialog>)
 * ═══════════════════════════════════════════════════════
 */

var CARS = [
 {id:'corvette', icon:'🏎️', img:'img/carros/corvette-c7.webp', name:'Corvette C7',
  letter:'Mi amor, el Corvette C7 pasa de 0 a 100 en segundos, pero tú me aceleras el corazón con entrar a la habitación. Me encanta verte manejar con esa seguridad, con una mano en el volante y la otra buscando la mía. Cuando me miras así, olvido cómo respirar. Llévame lejos y no me devuelvas nunca. Soy toda tuya, en cada curva y en cada recta. 💖'},
 {id:'370z', icon:'🚗', img:'img/carros/nissan-370z.webp', name:'Nissan 370Z',
  letter:'Chocomilk, el 370Z es pura adrenalina, y así me haces sentir cuando me abrazas por la cintura. Quiero perderme contigo en una carretera vacía de noche, con las ventanas abajo y tus besos de copiloto. Contigo no quiero frenar, quiero derrapar de amor hasta que amanezca. Eres mi mejor mala decisión y la repetiría mil veces. 🏎️💨'},
 {id:'s550', icon:'🐎', img:'img/carros/mustang-s550.webp', name:'Mustang S550',
  letter:'Cuando te escucho, tu voz me hace vibrar como el rugido de un Mustang S550 al arrancar. Tienes unas manos que me desarman y una forma de mirarme que me deja sin defensas. Ven aquí, bésame despacio y recuérdame por qué soy tuya. Mi corazón es tu garaje y tú tienes las llaves. 🐎💖'},
 {id:'rx7', icon:'🌀', img:'img/carros/mazda-rx7.webp', name:'Mazda RX-7',
  letter:'El RX-7 es único, un motor que ningún otro se atreve a imitar, como tú en mi vida. Nadie me besa como tú, nadie me abraza como tú, nadie me hace temblar como tú. Estoy tan enamorada que ya ni intento disimularlo. Eres mi obsesión más bonita y no pienso curarme de ti. 🌀💖'},
 {id:'mustang50', icon:'🔥', img:'img/carros/mustang-5-0.webp', name:'Mustang Ford 5.0',
  letter:'El Mustang 5.0 deja el asfalto en llamas, y tú dejas mi piel igual cuando me tocas. Contigo me da calor hasta en invierno. Quiero tus labios, tus brazos y tus noches enteras, sin prisa y sin relojes. Eres mi fuego favorito y quiero arder en ti toda la vida. 🔥💖'},
 {id:'gt350', icon:'🏁', img:'img/carros/mustang-gt350.webp', name:'GT350 Mustang',
  letter:'El GT350 nació para llevar todo al límite, y contigo yo también quiero vivir así: sin miedo y sin freno. Me vuelves intrépida, me vuelves atrevida, me vuelves tuya. Cada beso contigo es una vuelta rápida que no quiero que termine. Gana la carrera quien llegue primero a tus brazos, y esa soy yo. 🏁💖'},
 {id:'hellcat', icon:'😈', img:'img/carros/charger-hellcat.webp', name:'Charger SRT Hellcat Redeye',
  letter:'El Hellcat tiene 797 caballos, pero tú tienes poder sobre cada latido mío. Eres mi demonio favorito, el que me tienta, me enloquece y me hace pedirte otro beso, y otro más. Me tienes completamente rendida y me encanta. Si el infierno es estar así de enamorada de ti, quémame despacio. 😈💖'},
 {id:'m4', icon:'🎯', img:'img/carros/bmw-m4.webp', name:'BMW M4 G80',
  letter:'El BMW M4 es perfecto en cada curva, y tú eres perfecto en cada detalle que me enamora: tu cuello, tu risa, tu mirada cuando crees que no te veo. Me gusta cómo me agarras la mano, cómo me pegas a ti y cómo me susurras al oído. Quiero ser tu lugar favorito y tu antojo de todas las noches. Eres mío y yo soy tuya, así de simple. 🎯💖'},
 {id:'m3', icon:'🛣️', img:'img/carros/bmw-m3.webp', name:'BMW M3 G80',
  letter:'El BMW M3 es mi futuro contigo: elegante, poderoso y con muchísimo camino por delante. Quiero despertar a tu lado cada mañana, dormirme en tu pecho cada noche y llenar todo lo que hay en medio de besos. Quiero casarme con tu risa, con tus manías y con tus abrazos. Eres mi destino final, mi hogar y mi para siempre. Te amo con locura, con pasión y con el alma entera. 🛣️💖'}
];

(function(){
  var grid=document.getElementById('cars');
  if(!grid) return;
  var dlg=document.getElementById('dlg'),
      di=document.getElementById('di'),
      dt=document.getElementById('dt'),
      dp=document.getElementById('dp'),
      dx=document.getElementById('dx');

  grid.innerHTML = CARS.map(function(c,i){
    return '<button class="card" data-i="'+i+'"><div class="ic">'+c.icon+'</div><h3>'+c.name+'</h3><p>Leer carta 💌</p></button>';
  }).join('');

  grid.addEventListener('click',function(e){
    var b=e.target.closest('[data-i]'); if(!b) return;
    var c=CARS[b.dataset.i];
    dt.textContent = c.name;
    dp.textContent = c.letter;
    di.innerHTML = '<img src="'+c.img+'" alt="'+c.name+'" onerror="this.parentNode.textContent=\''+c.icon+'\'">';
    dlg.showModal();
  });
  dx.onclick = function(){ dlg.close(); };
})();