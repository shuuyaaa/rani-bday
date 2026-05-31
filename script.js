// ==========================================
// 1. ANIMASI TYPING EFFECT (Teks Kustom Haekal)
// ==========================================
const textToType = "Hi Ran,\n\nTonight, on June 1st, 2026, while we're both carrying so many thoughts about the future, I just want to pause for a moment and wish you a happy birthday.\n\nHappy 21st birthday, my love. Congratulations on everything you've been through, everything you've survived, and everything you've become.\n\nThere are many things I've never said, but if there's one thing I want you to know tonight, it's this:\n\nI still love you.\n\nJust as I did the very first time I saw you.\n\nNo matter how much time passes, no matter how life changes, that feeling remains quietly in my heart.\n\nI hope this new year of your life brings you happiness, peace, and all the beautiful things you deserve.\n\nHappy Birthday, Ran. ❤️";
let index = 0;

function typeWriter() {
    const heroParagraph = document.querySelector('.hero-content p');
    if (!heroParagraph) return;
    
    if (index < textToType.length) {
        heroParagraph.innerHTML += textToType.charAt(index);
        index++;
        setTimeout(typeWriter, 35); // Mengatur kecepatan ketikan berkala
    }
}

window.addEventListener('DOMContentLoaded', () => {
    const heroParagraph = document.querySelector('.hero-content p');
    if (heroParagraph) heroParagraph.innerHTML = ""; 
    setTimeout(typeWriter, 1200); // Mulai efek ketik setelah 1.2 detik halaman dibuka
});


// ==========================================
// 2. KURSOR TABURAN HATI (Sparkle/Heart Trail)
// ==========================================
window.addEventListener('mousemove', createSparkle);
window.addEventListener('touchmove', (e) => { createSparkle(e.touches[0]); });

function createSparkle(e) {
    const sparkle = document.createElement('div');
    const items = ['💖', '✨', '🌸', '💕'];
    sparkle.innerHTML = items[Math.floor(Math.random() * items.length)];
    
    sparkle.style.position = 'fixed';
    sparkle.style.left = e.clientX + 'px';
    sparkle.style.top = e.clientY + 'px';
    sparkle.style.fontSize = Math.random() * (20 - 10) + 10 + 'px';
    sparkle.style.pointerEvents = 'none';
    sparkle.style.zIndex = '99999';
    sparkle.style.transition = 'transform 0.8s ease, opacity 0.8s ease';
    
    document.body.appendChild(sparkle);
    
    setTimeout(() => {
        sparkle.style.transform = `translate(${(Math.random() - 0.5) * 50}px, ${(Math.random() - 0.5) * 50}px) scale(0)`;
        sparkle.style.opacity = '0';
    }, 50);
    
    setTimeout(() => { sparkle.remove(); }, 800);
}


// ==========================================
// 3. AUTO FLOATING HEARTS BACKGROUND
// ==========================================
function createFloatingHeart() {
    const container = document.getElementById('heartContainer');
    if (!container) return;
    
    const heart = document.createElement('div');
    const items = ['❤️', '💖', '🌸', '✨', '💕', '🍓', '🎀'];
    heart.innerHTML = items[Math.floor(Math.random() * items.length)];
    
    heart.style.position = 'fixed';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.top = '100vh';
    heart.style.fontSize = Math.random() * (30 - 12) + 12 + 'px';
    heart.style.animation = `heartFloat ${Math.random() * (6 - 3) + 3}s linear forwards`;
    heart.style.zIndex = '0';
    heart.style.pointerEvents = 'none';
    
    container.appendChild(heart);
    setTimeout(() => { heart.remove(); }, 6000);
}
setInterval(createFloatingHeart, 400);


// ==========================================
// 4. LOVE BERTEBARAN DI LANDING PAGE ATAS
// ==========================================
function createFallingHeroHeart() {
    const heroContainer = document.getElementById('heroHearts');
    if (!heroContainer) return;

    const heart = document.createElement('div');
    const heartTypes = ['❤️', '💖', '💕', '💗', '💘', '🌸'];
    heart.innerHTML = heartTypes[Math.floor(Math.random() * heartTypes.length)];

    heart.style.position = 'absolute';
    heart.style.left = Math.random() * 100 + '%';
    heart.style.top = '-20px';
    heart.style.fontSize = Math.random() * (25 - 12) + 12 + 'px';
    
    const duration = Math.random() * (5 - 3) + 3; 
    heart.style.animation = `loveFall ${duration}s linear forwards`;
    
    heroContainer.appendChild(heart);
    setTimeout(() => { heart.remove(); }, duration * 1000);
}
setInterval(createFallingHeroHeart, 250); // Kecepatan produksi love bertebaran atas


// ==========================================
// 5. TOMBOL "NO" KABUR + MENGECIL & "YES" MEMBESAR
// ==========================================
const noBtn = document.getElementById('noBtn');
const yesBtn = document.getElementById('yesBtn');
let noScale = 1;
let yesScale = 1;

noBtn.addEventListener('mouseover', alterButtons);
noBtn.addEventListener('click', alterButtons);

function alterButtons() {
    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);
    noBtn.style.position = 'fixed';
    noBtn.style.left = x + 'px';
    noBtn.style.top = y + 'px';
    
    noScale -= 0.1;
    if (noScale < 0.2) noScale = 0.2; 
    noBtn.style.transform = `scale(${noScale})`;
    
    yesScale += 0.15;
    yesBtn.style.transform = `scale(${yesScale})`;
}


// ==========================================
// 6. SUBMIT FORM & LEDAKAN KONFETI HEBOH
// ==========================================
const form = document.getElementById('proposalForm');

form.addEventListener('submit', function(e) {
    e.preventDefault(); 
    
    yesBtn.innerHTML = "Sending... 💞";
    yesBtn.disabled = true;

    const formData = new FormData(form);
    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: json
    })
    .then(async (response) => {
        if (response.status == 200) {
            const overlay = document.getElementById('successOverlay');
            overlay.classList.remove('hidden');
            
            for(let i = 0; i < 300; i++) {
                setTimeout(createPinkConfetti, i * 5);
            }
        } else {
            alert("Something went wrong, but I still love you! ❤️");
        }
    })
    .catch(error => {
        alert("Check your connection, standard love error.");
    })
    .then(function() {
        yesBtn.innerHTML = "Yes, I will!";
        yesBtn.disabled = false;
    });
});

function createPinkConfetti() {
    const colors = ['#ff85a1', '#fbb1bd', '#f9d1d1', '#ffffff', '#fff0f3'];
    const confetti = document.createElement('div');
    
    confetti.style.position = 'fixed';
    confetti.style.width = Math.random() * (12 - 6) + 6 + 'px';
    confetti.style.height = confetti.style.width;
    confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    confetti.style.left = Math.random() * 100 + 'vw';
    confetti.style.top = '-5vh';
    confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
    confetti.style.zIndex = '10000';
    confetti.style.pointerEvents = 'none';
    confetti.style.animation = `fall ${Math.random() * 2 + 1.5}s linear forwards`;
    
    document.body.appendChild(confetti);
    setTimeout(() => { confetti.remove(); }, 3500);
}