// Configuración inicial
document.addEventListener('DOMContentLoaded', function() {
    initializePage();
    setupEventListeners();
    updateVisitCounter();
});

// Inicializar la página
function initializePage() {
    // Establecer fecha de deploy
    const deployDate = new Date().toLocaleDateString('es-ES', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
    document.getElementById('deploy-date').textContent = deployDate;
    
    // Cargar tema guardado
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        document.body.classList.add('light-theme');
    }
    
    // Cargar contador de clics
    const savedClicks = localStorage.getItem('clickCount') || 0;
    document.getElementById('click-counter').textContent = savedClicks;
}

// Configurar event listeners
function setupEventListeners() {
    // Botón de cambio de tema
    const themeToggle = document.getElementById('theme-toggle');
    themeToggle.addEventListener('click', toggleTheme);
    
    // Contador de clics
    let clickCount = parseInt(localStorage.getItem('clickCount') || 0);
    themeToggle.addEventListener('click', function() {
        clickCount++;
        document.getElementById('click-counter').textContent = clickCount;
        localStorage.setItem('clickCount', clickCount);
        
        // Efecto de confeti en múltiplos de 10
        if (clickCount % 10 === 0) {
            createConfetti();
        }
    });
    
    // Animación de hover en las tarjetas
    const cards = document.querySelectorAll('.info-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// Cambiar tema
function toggleTheme() {
    document.body.classList.toggle('light-theme');
    
    // Guardar preferencia
    const theme = document.body.classList.contains('light-theme') ? 'light' : 'dark';
    localStorage.setItem('theme', theme);
    
    // Feedback visual
    const btn = document.getElementById('theme-toggle');
    btn.textContent = theme === 'light' ? 'Cambiar Tema 🌙' : 'Cambiar Tema 🌓';
    
    // Efecto de transición suave
    btn.style.transform = 'scale(0.95)';
    setTimeout(() => {
        btn.style.transform = 'scale(1)';
    }, 100);
}

// Actualizar contador de visitas
function updateVisitCounter() {
    let visits = parseInt(localStorage.getItem('visits') || 0);
    visits++;
    localStorage.setItem('visits', visits);
    
    const counter = document.getElementById('visit-counter');
    animateValue(counter, 0, visits, 1000);
}

// Animar números
function animateValue(element, start, end, duration) {
    const range = end - start;
    const increment = end > start ? 1 : -1;
    const stepTime = Math.abs(Math.floor(duration / range));
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        element.textContent = current;
        if (current === end) {
            clearInterval(timer);
        }
    }, stepTime);
}

// Crear efecto confeti
function createConfetti() {
    const colors = ['#6366f1', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444'];
    const confettiCount = 50;
    
    for (let i = 0; i < confettiCount; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.width = '10px';
            confetti.style.height = '10px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.left = Math.random() * window.innerWidth + 'px';
            confetti.style.top = '-10px';
            confetti.style.borderRadius = '50%';
            confetti.style.pointerEvents = 'none';
            confetti.style.zIndex = '9999';
            confetti.style.transition = 'all 3s ease-out';
            
            document.body.appendChild(confetti);
            
            setTimeout(() => {
                confetti.style.top = window.innerHeight + 'px';
                confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
                confetti.style.opacity = '0';
            }, 10);
            
            setTimeout(() => {
                confetti.remove();
            }, 3000);
        }, i * 30);
    }
}

// Easter egg: Konami code
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', function(e) {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);
    
    if (konamiCode.join(',') === konamiSequence.join(',')) {
        activateEasterEgg();
    }
});

function activateEasterEgg() {
    alert('🎉 ¡Código Konami activado! ¡Felicidades por encontrar el easter egg!');
    createConfetti();
    document.body.style.animation = 'rainbow 2s linear infinite';
}

// Consola de información
console.log('%c🚀 Deploy con GitHub Actions', 'font-size: 20px; color: #6366f1; font-weight: bold;');
console.log('%cSitio desplegado correctamente usando Personal Access Token', 'font-size: 14px; color: #10b981;');
console.log('%cTip: Intenta el código Konami (↑↑↓↓←→←→BA)', 'font-size: 12px; color: #8b5cf6;');
