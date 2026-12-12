
const targetDate = new Date("2027-01-01T00:00:00+05:30");

const countdownScreen = document.getElementById("countdownScreen");
const celebrationScreen = document.getElementById("celebrationScreen");

const daysElement = document.getElementById("days");
const hoursElement = document.getElementById("hours");
const minutesElement = document.getElementById("minutes");
const secondsElement = document.getElementById("seconds");

let celebrationStarted = false;

function showCelebration() {
    if (celebrationStarted) return;

    celebrationStarted = true;
    countdownScreen.classList.add("hidden");
    celebrationScreen.classList.remove("hidden");

    startFireworks();
}

function updateCountdown() {
    const now = new Date();
    const difference = targetDate.getTime() - now.getTime();

    if (difference <= 0) {
        showCelebration();
        return;
    }

    const days = Math.floor(difference / 86400000);
    const hours = Math.floor((difference / 3600000) % 24);
    const minutes = Math.floor((difference / 60000) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    daysElement.textContent = String(days).padStart(2, "0");
    hoursElement.textContent = String(hours).padStart(2, "0");
    minutesElement.textContent = String(minutes).padStart(2, "0");
    secondsElement.textContent = String(seconds).padStart(2, "0");
}

function startFireworks() {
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

        const colors = ["#ffd166", "#c8a2ff", "#ff83c5", "#8be9fd"];

        for (let i = 0; i < 65; i++) {
            const angle = Math.random() * Math.PI * 2;
            const speed = Math.random() * 4 + 1;

            particles.push({
                x: x,
                y: y,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                life: 90,
                color: colors[Math.floor(Math.random() * colors.length)]
            });
        }
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        if (Math.random() < 0.045) {
            createFirework();
        }

        particles.forEach((p) => {
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.025;
            p.life--;

            ctx.globalAlpha = Math.max(p.life / 90, 0);
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
            ctx.fill();
        });

        particles = particles.filter(p => p.life > 0);
        ctx.globalAlpha = 1;

        requestAnimationFrame(animate);
    }

    animate();
}

updateCountdown();
setInterval(updateCountdown, 1000);
