
// CHANGE YOUR FRIEND'S NAME HERE
const bestFriendName = "SREEJEET";

// Target New Year: January 1, 2027
const targetDate = new Date(2027, 0, 1, 0, 0, 0);

const waiting = document.getElementById("waiting");
const finalCountdown = document.getElementById("finalCountdown");
const celebration = document.getElementById("celebration");
const secretBtn = document.getElementById("secretBtn");
const timer = document.getElementById("timer");
const countNumber = document.getElementById("countNumber");

let celebrationStarted = false;
let countdownStarted = false;
let fireworksInterval = null;

function updateTimer() {
    const now = new Date();
    const difference = targetDate - now;

    if (difference > 0) {
        const days = Math.floor(difference / 86400000);
        const hours = Math.floor((difference % 86400000) / 3600000);
        const minutes = Math.floor((difference % 3600000) / 60000);
        const seconds = Math.floor((difference % 60000) / 1000);

        timer.innerHTML =
            `${days} Days : ${hours} Hours : ${minutes} Min : ${seconds} Sec`;
    } else {
        if (!countdownStarted && !celebrationStarted) {
            startFinalCountdown();
        }
    }
}

function startFinalCountdown() {
    countdownStarted = true;

    waiting.classList.add("hidden");
    finalCountdown.classList.remove("hidden");

    let count = 5;
    countNumber.textContent = count;

    const interval = setInterval(() => {
        count--;

        countNumber.textContent = count;

        if (count === 0) {
            clearInterval(interval);

            setTimeout(() => {
                finalCountdown.classList.add("hidden");
                startCelebration();
            }, 700);
        }
    }, 1000);
}

function startCelebration() {
    if (celebrationStarted) return;

    celebrationStarted = true;

    celebration.classList.remove("hidden");
    secretBtn.classList.remove("hidden");

    document.getElementById("mainTitle").textContent =
        "🎊 Welcome 2027! 🎊";

    startFireworks();
}

// SECRET MESSAGE
secretBtn.addEventListener("click", () => {
    document.getElementById("friendName").textContent =
        "Dear " + bestFriendName + " ❤️";

    document.getElementById("secretMessage")
        .classList.remove("hidden");

    secretBtn.classList.add("hidden");
});

document.getElementById("closeBtn").addEventListener("click", () => {
    document.getElementById("secretMessage")
        .classList.add("hidden");

    secretBtn.classList.remove("hidden");
});

// FIREWORKS ANIMATION
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

let particles = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

function createFirework() {
    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height * 0.65;

    const colors = [
        "#ff004c", "#ffff00", "#00ffff",
        "#ff00ff", "#ffffff", "#00ff66"
    ];

    const color = colors[
        Math.floor(Math.random() * colors.length)
    ];

    for (let i = 0; i < 55; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 5 + 2;

        particles.push({
            x,
            y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            life: 80,
            color
        });
    }
}

function animateFireworks() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((p) => {
        ctx.globalAlpha = p.life / 80;
        ctx.fillStyle = p.color;

        ctx.beginPath();
        ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
        ctx.fill();

        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.035;
        p.life--;
    });

    particles = particles.filter(p => p.life > 0);

    ctx.globalAlpha = 1;
    requestAnimationFrame(animateFireworks);
}

animateFireworks();

function startFireworks() {
    if (fireworksInterval) return;

    createFirework();

    fireworksInterval = setInterval(() => {
        createFirework();
        createFirework();
    }, 650);
}

// Start everything
updateTimer();
setInterval(updateTimer, 1000);
