/* ==========================================================================
   CONFIGURAÇÃO RÁPIDA (EDITE SEUS DADOS AQUI)
   ========================================================================== */
const CONFIG = {
  nomeDela: "Isabela",
  seuNome: "Guilherme-seu amor",
  dataAniversarioTexto: "21 de Dezembro",
  // Data de início do namoro no formato: "AAAA-MM-DDTHH:MM:SS"
  // Exemplo: "2023-06-12T20:00:00"
  inicioRelacionamento: "2024-07-16T00:00:00"
};

// Aplica os nomes configurados
document.getElementById('partner-name').textContent = CONFIG.nomeDela;
document.getElementById('sender-name').textContent = CONFIG.seuNome;
document.getElementById('hero-date').textContent = CONFIG.dataAniversarioTexto;

/* ==========================================================================
   CONTADOR EM TEMPO REAL
   ========================================================================== */
function updateCounter() {
  const startDate = new Date(CONFIG.inicioRelacionamento);
  const now = new Date();
  if (isNaN(startDate.getTime()) || now < startDate) return;

  let years = now.getFullYear() - startDate.getFullYear();
  const anniversary = new Date(startDate);
  anniversary.setFullYear(startDate.getFullYear() + years);

  if (anniversary > now) {
    years--;
    anniversary.setFullYear(startDate.getFullYear() + years);
  }

  const diff = now - anniversary;
  const totalSeconds = Math.floor(diff / 1000);
  const totalMinutes = Math.floor(totalSeconds / 60);
  const totalHours = Math.floor(totalMinutes / 60);
  const totalDays = Math.floor(totalHours / 24);

  const days = totalDays;
  const hours = totalHours % 24;
  const minutes = totalMinutes % 60;
  const seconds = totalSeconds % 60;

  document.getElementById('years').textContent = years;
  document.getElementById('days').textContent = days;
  document.getElementById('hours').textContent = String(hours).padStart(2, '0');
  document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
  document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
}

setInterval(updateCounter, 1000);
updateCounter();

window.addEventListener('load', () => {
  const splashScreen = document.getElementById('splash-screen');

  window.setTimeout(() => {
    splashScreen.classList.add('hidden');
    document.body.classList.remove('splash-active');
    window.setTimeout(() => splashScreen.remove(), 800);
  }, 3000);
});

/* ==========================================================================
   CARROSSÉIS DE FOTOS DA LINHA DO TEMPO
   ========================================================================== */
document.querySelectorAll('.photo-carousel').forEach((carousel) => {
  const track = carousel.querySelector('.photo-track');
  const slides = Array.from(track.querySelectorAll('.photo-slide'));
  const indicators = Array.from(carousel.querySelectorAll('.photo-indicator'));
  const previousButton = carousel.querySelector('.photo-prev');
  const nextButton = carousel.querySelector('.photo-next');

  const updateCarousel = () => {
    const activeIndex = Math.round(track.scrollLeft / track.clientWidth);

    indicators.forEach((indicator, index) => {
      if (index === activeIndex) {
        indicator.setAttribute('aria-current', 'true');
      } else {
        indicator.removeAttribute('aria-current');
      }
    });

    previousButton.disabled = activeIndex === 0;
    nextButton.disabled = activeIndex === slides.length - 1;
  };

  previousButton.addEventListener('click', () => {
    track.scrollBy({ left: -track.clientWidth, behavior: 'smooth' });
  });

  nextButton.addEventListener('click', () => {
    track.scrollBy({ left: track.clientWidth, behavior: 'smooth' });
  });

  indicators.forEach((indicator, index) => {
    indicator.addEventListener('click', () => {
      track.scrollTo({ left: index * track.clientWidth, behavior: 'smooth' });
    });
  });

  track.addEventListener('scroll', updateCarousel, { passive: true });
  updateCarousel();
});

/* ==========================================================================
   INTERAÇÕES (CHECKLIST, VALES E CORAÇÕES)
   ========================================================================== */
function toggleBucket(element) {
  element.classList.toggle('done');
  if (element.classList.contains('done')) {
    spawnHearts(5);
  }
}

function redeemVoucher(card) {
  if (!card.classList.contains('redeemed')) {
    card.classList.add('redeemed');
    const btn = card.querySelector('.voucher-btn');
    btn.textContent = 'Resgatado ❤️';
    spawnHearts(12);
  }
}

function spawnHearts(count) {
  const container = document.getElementById('hearts-container');
  const emojis = ['❤️', '💖', '🌹', '💕'];
  
  for (let i = 0; i < count; i++) {
    const heart = document.createElement('div');
    heart.className = 'floating-heart';
    heart.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    heart.style.left = Math.random() * 90 + 5 + '%';
    heart.style.animationDuration = (Math.random() * 1.5 + 2) + 's';
    heart.style.animationDelay = (Math.random() * 0.4) + 's';
    
    container.appendChild(heart);
    setTimeout(() => heart.remove(), 3600);
  }
}