// DOM Elements
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const celebration = document.getElementById('celebration');
const card = document.querySelector('.card');
const heartsContainer = document.getElementById('heartsContainer');

// Track how many times they tried to click no
let noClickAttempts = 0;

// Messages for the no button
const noMessages = [
    "No",
    "Are you sure?",
    "Really?",
    "Think again!",
    "Pretty please?",
    "Give me a chance!",
    "Don't do this!",
    "I'll be sad :(",
    "You're breaking my heart!",
    "Just say yes!",
    "PLEASE! 🥺"
];

// Create falling hearts
function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.innerHTML = ['💕', '💖', '💗', '💓', '❤️', '💘', '💝'][Math.floor(Math.random() * 7)];
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
    heart.style.animationDuration = (Math.random() * 3 + 4) + 's';
    heart.style.animationDelay = Math.random() * 2 + 's';
    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 7000);
}

// Start heart rain
setInterval(createHeart, 300);

// Yes button click handler
yesBtn.addEventListener('click', () => {
    card.classList.add('hidden');
    celebration.classList.remove('hidden');
    createConfetti();

    // Create lots of hearts for celebration
    for (let i = 0; i < 50; i++) {
        setTimeout(createHeart, i * 100);
    }
});

// No button hover/click handler
noBtn.addEventListener('mouseover', moveNoButton);
noBtn.addEventListener('click', moveNoButton);
noBtn.addEventListener('touchstart', moveNoButton);

function moveNoButton(e) {
    e.preventDefault();
    noClickAttempts++;

    // Update the no button text
    if (noClickAttempts < noMessages.length) {
        noBtn.textContent = noMessages[noClickAttempts];
    }

    // Make yes button bigger
    const currentScale = 1 + (noClickAttempts * 0.15);
    yesBtn.style.transform = `scale(${Math.min(currentScale, 2.5)})`;
    yesBtn.style.zIndex = '10';

    // Move no button to random position
    const card = document.querySelector('.card');
    const cardRect = card.getBoundingClientRect();

    const maxX = cardRect.width - noBtn.offsetWidth - 40;
    const maxY = 150;

    const randomX = Math.random() * maxX - maxX/2;
    const randomY = Math.random() * maxY;

    noBtn.style.position = 'relative';
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';

    // Make no button smaller
    const noScale = Math.max(1 - (noClickAttempts * 0.1), 0.3);
    noBtn.style.transform = `scale(${noScale})`;

    // After many attempts, hide the no button completely
    if (noClickAttempts >= 10) {
        noBtn.style.opacity = '0';
        noBtn.style.pointerEvents = 'none';
    }
}

// Create confetti for celebration
function createConfetti() {
    const confettiEmojis = ['🎉', '💖', '✨', '💕', '🎊', '💗', '⭐', '💝'];

    for (let i = 0; i < 100; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.classList.add('confetti');
            confetti.innerHTML = confettiEmojis[Math.floor(Math.random() * confettiEmojis.length)];
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
            document.body.appendChild(confetti);

            setTimeout(() => {
                confetti.remove();
            }, 4000);
        }, i * 50);
    }
}
