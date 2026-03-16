// === DIVISION CARDS MODAL ===
const divisionData = {
  task: {
    title: 'UNIDAD TASK FORCES 134°',
    text: 'La Unidad Task 134 es un grupo de intervención rápida ante situaciones críticas, tales como: toma de rehenes, protección de diplomáticos, aseguramiento de documentación de alto valor, operaciones de gran impacto y protección del mando superior.',
    img: src="assets/TaskForce.png"
  },
  forense: {
    title: 'AGENTE FORENSE A.N.I',
    text: 'Un agente forense es el agente principal de la A.N.I el cuál realiza asignaciones de investigación a gran escala  o tareas más criticas ordenadas por la dirección nacional.',
    img: src="assets/Funcionprincipal.png"
  },
  instructor: {
    title: 'INSTRUCTOR EDI',
    text: 'Un agente forense tiene la posibilidad de postular y formar parte de la facultad de educación de la escuela de inteligencia A.N.I y comenzar a enseñar en está gran institución.',
    img: src="assets/EDI.png"
  }
};
document.querySelectorAll('.division-card').forEach(card => {
  card.addEventListener('click', function() {
    const type = card.getAttribute('data-division');
    const data = divisionData[type];
    if (data) {
      document.getElementById('division-modal-title').textContent = data.title;
      document.getElementById('division-modal-text').textContent = data.text;
      document.getElementById('division-modal-img').src = data.img;
      document.getElementById('division-modal').classList.add('active');
    }
  });
});
document.getElementById('division-modal-close').addEventListener('click', function() {
  document.getElementById('division-modal').classList.remove('active');
});
document.getElementById('division-modal').addEventListener('click', function(e) {
  if (e.target === this) {
    this.classList.remove('active');
  }
});
// === OPERATIONS MODAL ===
document.querySelectorAll('.operation-card').forEach((card, idx) => {
  card.addEventListener('click', function() {
    const modal = document.getElementById('operation-modal');
    const title = document.getElementById('operation-modal-title');
    const text = document.getElementById('operation-modal-text');
    if (idx === 2) {
      title.textContent = 'ACCESS RESTRICTED';
      text.textContent = 'LEVEL 9 CLEARANCE REQUIRED';
    } else {
      title.textContent = 'ACCESS RESTRICTED';
      text.textContent = 'LEVEL 3 CLEARANCE REQUIRED';
    }
    modal.classList.add('active');
  });
});
document.querySelector('.close-operation-modal').addEventListener('click', function() {
  document.getElementById('operation-modal').classList.remove('active');
});
document.getElementById('operation-modal').addEventListener('click', function(e) {
  if (e.target === this) {
    this.classList.remove('active');
  }
});
// === ABOUT CARDS MODAL ===
document.querySelectorAll('.about-card').forEach(card => {
  card.addEventListener('click', function() {
    const title = card.querySelector('h3').textContent;
    const text = card.querySelector('.about-full').textContent;
    document.getElementById('about-modal-title').textContent = title;
    document.getElementById('about-modal-text').textContent = text;
    document.getElementById('about-modal').classList.add('active');
  });
});
document.querySelector('.about-modal-close').addEventListener('click', function() {
  document.getElementById('about-modal').classList.remove('active');
});
document.getElementById('about-modal').addEventListener('click', function(e) {
  if (e.target === this) {
    this.classList.remove('active');
  }
});
// === NAVBAR SCROLL EFFECT ===
window.addEventListener('scroll', function() {
  const navbar = document.getElementById('navbar');
  if (window.scrollY > 60) {
    navbar.classList.add('solid');
  } else {
    navbar.classList.remove('solid');
  }
});

// === TERMINAL TYPING EFFECT ===
const terminalTexts = [
  'Las tarjetas que se resaltan en rojo al pasar el cursor son seleccionables.',
  'Analiza antes de actuar.',
  'La inteligencia comienza donde termina la evidencia visible.',
  'Bienvenido, aspirante.'
];
let terminalIndex = 0;
let charIndex = 0;
const terminalDiv = document.getElementById('terminal-effect');
function typeTerminalText() {
  if (!terminalDiv) return;
  if (charIndex < terminalTexts[terminalIndex].length) {
    terminalDiv.textContent += terminalTexts[terminalIndex][charIndex];
    charIndex++;
    setTimeout(typeTerminalText, 40);
  } else {
    setTimeout(() => {
      terminalDiv.textContent = '';
      charIndex = 0;
      terminalIndex = (terminalIndex + 1) % terminalTexts.length;
      setTimeout(typeTerminalText, 600);
    }, 1200);
  }
}
typeTerminalText();

// === CLASSIFIED FILES MODAL ===
document.querySelectorAll('.classified-file').forEach(file => {
  file.addEventListener('click', () => {
    document.getElementById('classified-modal').classList.add('active');
  });
});
document.querySelector('.close-modal').addEventListener('click', () => {
  document.getElementById('classified-modal').classList.remove('active');
});
document.getElementById('classified-modal').addEventListener('click', (e) => {
  if (e.target === e.currentTarget) {
    document.getElementById('classified-modal').classList.remove('active');
  }
});

// === POSTULATION FORM SUBMIT ===
document.querySelector('.postulation-form').addEventListener('submit', function(e) {
  e.preventDefault();
  alert('Solicitud enviada. Pronto nos pondremos en contacto.');
  this.reset();
});
