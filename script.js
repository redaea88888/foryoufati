const messages = [
    "benti💕",
    "kanbgiiiik 🌹",
    "Beautiful ✨",
    "Sweet 💖",
    "nti wardati 🌸",
    "Smile 😊",
    "nti Cute 🥰",
    "9tita dyali  🦋",
    "dyalk bohdak ✨",
    "dyalti ana  ❤️"
];

function createBubble() {
    const container = document.getElementById('bubbles-container');
    const bubble = document.createElement('div');
    bubble.classList.add('bubble');

    // Random position and timing
    const size = Math.random() * 80 + 70; // 70px to 150px
    const left = Math.random() * 100; // 0% to 100%
    const duration = Math.random() * 8 + 12; // 12s to 20s float time

    bubble.style.width = `${size}px`;
    bubble.style.height = `${size}px`;
    bubble.style.left = `${left}vw`;
    bubble.style.animationDuration = `${duration}s`;

    // Adjust font size based on bubble size
    bubble.style.fontSize = `${size * 0.2}px`;

    bubble.innerText = messages[Math.floor(Math.random() * messages.length)];

    container.appendChild(bubble);

    // Clean up bubble element after animation ends
    setTimeout(() => {
        bubble.remove();
    }, duration * 1000);
}

// Start generating bubbles at regular intervals
setInterval(createBubble, 1200);

// Initialize a few bubbles immediately
for (let i = 0; i < 6; i++) {
    setTimeout(createBubble, i * 400);
}

// Interacting with the Cat Easter Egg
const catBtn = document.getElementById('cat-btn');
const secretMsg = document.getElementById('secret-message');

catBtn.addEventListener('click', () => {
    // Reveal the secret romantic message
    secretMsg.classList.add('visible');

    // Create an explosion of extra bubbles for fun
    for (let i = 0; i < 10; i++) {
        setTimeout(createBubble, 100);
    }
});

// Click anywhere on the secret message to close it
secretMsg.addEventListener('click', () => {
    secretMsg.classList.remove('visible');
});
