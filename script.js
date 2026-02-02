document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const yesBtn = document.getElementById('yesBtn');
    const noBtn = document.getElementById('noBtn');
    const mainContainer = document.getElementById('mainContainer');
    const successContainer = document.getElementById('successContainer');
    const jokeText = document.getElementById('jokeText');
    const subtitle = document.getElementById('subtitle');

    // Fun messages when trying to click No
    const noMessages = [
        { text: "Are you sure? 🥺", icon: "😢" },
        { text: "Really really sure?", icon: "🥹" },
        { text: "Think again, please!", icon: "💭" },
        { text: "Don't break my heart!", icon: "💔" },
        { text: "I'll be super sad!", icon: "😭" },
        { text: "Pretty please?", icon: "🙏" },
        { text: "What if I say please?", icon: "🌹" },
        { text: "Just give me a chance!", icon: "⭐" },
        { text: "You're making me cry!", icon: "😿" },
        { text: "I'll get you chocolates!", icon: "🍫" },
        { text: "How about flowers?", icon: "💐" },
        { text: "I promise to be amazing!", icon: "✨" }
    ];

    const jokes = [
        "Why did the Valentine's Day card go to therapy? It had too many issues! 💌",
        "Are you a magician? Because whenever I look at you, everyone else disappears! ✨",
        "Do you have a map? I just got lost in your eyes! 🗺️",
        "If you were a vegetable, you'd be a cute-cumber! 🥒",
        "Are you a camera? Because every time I look at you, I smile! 📸",
        "You must be tired because you've been running through my mind all day! 🏃",
        "Is your name Google? Because you have everything I've been searching for! 🔍",
        "Do you believe in love at first sight, or should I walk by again? 💕"
    ];

    let messageIndex = 0;
    let jokeIndex = 0;

    // Initialize background animations
    initFloatingHearts();
    initSparkles();

    // ===== Floating Hearts Background =====
    function initFloatingHearts() {
        const container = document.getElementById('floatingHearts');
        const hearts = ['💕', '💖', '💗', '💝', '❤️', '💘', '💓'];

        function createHeart() {
            const heart = document.createElement('div');
            heart.className = 'floating-heart';
            heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.animationDuration = (Math.random() * 4 + 6) + 's';
            heart.style.animationDelay = Math.random() * 2 + 's';
            heart.style.fontSize = (Math.random() * 1.5 + 1) + 'rem';
            container.appendChild(heart);

            setTimeout(() => heart.remove(), 10000);
        }

        // Create initial hearts
        for (let i = 0; i < 8; i++) {
            setTimeout(createHeart, i * 300);
        }

        // Continuously create hearts
        setInterval(createHeart, 1000);
    }

    // ===== Sparkles Effect =====
    function initSparkles() {
        const container = document.getElementById('sparkles');

        function createSparkle() {
            const sparkle = document.createElement('div');
            sparkle.className = 'sparkle';
            sparkle.style.left = Math.random() * 100 + '%';
            sparkle.style.top = Math.random() * 100 + '%';
            sparkle.style.animationDelay = Math.random() * 2 + 's';
            container.appendChild(sparkle);

            setTimeout(() => sparkle.remove(), 3000);
        }

        for (let i = 0; i < 15; i++) {
            setTimeout(createSparkle, i * 200);
        }

        setInterval(createSparkle, 400);
    }

    // ===== No Button - Move on Hover =====
    function moveNoButton(e) {
        e.preventDefault();

        // Update button text
        const message = noMessages[messageIndex];
        noBtn.querySelector('.btn-text').textContent = message.text;
        noBtn.querySelector('.btn-icon').textContent = message.icon;
        messageIndex = (messageIndex + 1) % noMessages.length;

        // Show a joke
        jokeText.textContent = jokes[jokeIndex];
        jokeText.classList.remove('hidden');
        jokeIndex = (jokeIndex + 1) % jokes.length;

        // Update subtitle
        subtitle.innerHTML = '<span class="emoji">😅</span> Come on, just say yes! <span class="emoji">💖</span>';

        // Make button movable
        noBtn.classList.add('moving');

        // Calculate new position
        const btnRect = noBtn.getBoundingClientRect();
        const btnWidth = btnRect.width;
        const btnHeight = btnRect.height;

        // Window dimensions with padding
        const padding = 20;
        const maxX = window.innerWidth - btnWidth - padding;
        const maxY = window.innerHeight - btnHeight - padding;

        // Generate random position
        let newX, newY;
        let attempts = 0;
        const maxAttempts = 10;

        do {
            newX = Math.max(padding, Math.random() * maxX);
            newY = Math.max(padding, Math.random() * maxY);
            attempts++;
        } while (
            attempts < maxAttempts &&
            Math.abs(newX - btnRect.left) < 100 &&
            Math.abs(newY - btnRect.top) < 100
        );

        // Apply new position
        noBtn.style.left = newX + 'px';
        noBtn.style.top = newY + 'px';

        // Grow the Yes button slightly as No keeps moving
        const currentScale = parseFloat(yesBtn.style.transform?.replace('scale(', '').replace(')', '') || 1);
        if (currentScale < 1.3) {
            yesBtn.style.transform = `scale(${Math.min(currentScale + 0.05, 1.3)})`;
        }
    }

    // Event listeners for No button
    noBtn.addEventListener('mouseenter', moveNoButton);
    noBtn.addEventListener('touchstart', moveNoButton, { passive: false });
    noBtn.addEventListener('click', moveNoButton);

    // ===== Yes Button Click =====
    yesBtn.addEventListener('click', () => {
        mainContainer.classList.add('hidden');
        successContainer.classList.remove('hidden');

        // Start celebrations
        startConfetti();
        startSuccessHearts();

        // Add extra excitement
        document.body.style.overflow = 'hidden';
    });

    // ===== Confetti Effect =====
    function startConfetti() {
        const container = document.getElementById('confetti');
        const colors = ['#ff4d6d', '#ff6b9d', '#ff8fa3', '#ffb3c6', '#ffd6e0', '#fff', '#ffd700'];
        const shapes = ['circle', 'square', 'heart'];

        function createConfetti() {
            const confetti = document.createElement('div');
            const shape = shapes[Math.floor(Math.random() * shapes.length)];
            confetti.className = `confetti ${shape}`;
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.animationDuration = (Math.random() * 2 + 3) + 's';
            confetti.style.width = (Math.random() * 8 + 6) + 'px';
            confetti.style.height = confetti.style.width;

            container.appendChild(confetti);
            setTimeout(() => confetti.remove(), 5000);
        }

        // Initial burst
        for (let i = 0; i < 100; i++) {
            setTimeout(createConfetti, i * 30);
        }

        // Continuous confetti
        setInterval(() => {
            for (let i = 0; i < 5; i++) {
                createConfetti();
            }
        }, 500);
    }

    // ===== Success Hearts Effect =====
    function startSuccessHearts() {
        const container = document.getElementById('successHearts');
        const hearts = ['💕', '💖', '💗', '💝', '❤️', '💘', '💓', '💞', '💟'];

        function createSuccessHeart() {
            const heart = document.createElement('div');
            heart.className = 'floating-heart';
            heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.animationDuration = (Math.random() * 3 + 4) + 's';
            heart.style.fontSize = (Math.random() * 2 + 1.5) + 'rem';
            container.appendChild(heart);

            setTimeout(() => heart.remove(), 8000);
        }

        // More frequent hearts for celebration
        setInterval(createSuccessHeart, 300);
    }

    // ===== Handle Window Resize =====
    window.addEventListener('resize', () => {
        if (noBtn.classList.contains('moving')) {
            const btnRect = noBtn.getBoundingClientRect();

            // Reposition if button is outside viewport
            if (btnRect.right > window.innerWidth) {
                noBtn.style.left = (window.innerWidth - btnRect.width - 20) + 'px';
            }
            if (btnRect.bottom > window.innerHeight) {
                noBtn.style.top = (window.innerHeight - btnRect.height - 20) + 'px';
            }
        }
    });

    // ===== Prevent Context Menu on Mobile =====
    document.addEventListener('contextmenu', (e) => {
        if (e.target === noBtn || noBtn.contains(e.target)) {
            e.preventDefault();
        }
    });
});
