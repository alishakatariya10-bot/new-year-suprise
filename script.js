
// GET HTML ELEMENTS

const intro = document.getElementById("intro");
const mainWebsite = document.getElementById("mainWebsite");

const yesBtn = document.getElementById("yesBtn");
const definitelyBtn = document.getElementById("definitelyBtn");


// OPEN THE NEW YEAR WEBSITE

function openWebsite() {

    intro.style.transition = "opacity 1s ease";
    intro.style.opacity = "0";

    setTimeout(() => {

        intro.style.display = "none";

        mainWebsite.hidden = false;

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }, 1000);

}


// BUTTON EVENTS

yesBtn.addEventListener("click", openWebsite);

definitelyBtn.addEventListener("click", openWebsite);



// GOLDEN FIREWORKS ANIMATION

const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

let particles = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);

function createFirework(x, y) {

    const colors = ["#D4AF37", "#F5D98B", "#FFFFFF"];

    for (let i = 0; i < 45; i++) {

        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 4 + 1;

        particles.push({
            x: x,
            y: y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            life: 70,
            color: colors[
                Math.floor(Math.random() * colors.length)
            ]
        });
    }
}

function animateFireworks() {

    if (!canvas || !ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((p, index) => {

        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.025;
        p.life--;

        ctx.globalAlpha = Math.max(0, p.life / 70);

        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
        ctx.fill();

        if (p.life <= 0) {
            particles.splice(index, 1);
        }

    });

    ctx.globalAlpha = 1;

    requestAnimationFrame(animateFireworks);
}

animateFireworks();

function launchFireworks() {

    createFirework(
        Math.random() * canvas.width,
        Math.random() * canvas.height * 0.65
    );

}

setInterval(launchFireworks, 1200);

// FLOATING GOLDEN PARTICLES
const particleColors = ["#D4AF37", "#F5D98B", "#FFFFFF"];

function createGoldenParticle() {
    const particle = document.createElement("div");

    particle.className = "golden-particle";
    particle.style.left = Math.random() * 100 + "vw";
    particle.style.animationDuration = (4 + Math.random() * 6) + "s";
    particle.style.opacity = Math.random() * 0.7 + 0.3;
    particle.style.background =
        particleColors[Math.floor(Math.random() * particleColors.length)];

    document.body.appendChild(particle);

    setTimeout(() => {
        particle.remove();
    }, 10000);
}

setInterval(createGoldenParticle, 250);


// LIVE COUNTDOWN TO 2027
const newYearDate = new Date("January 1, 2027 00:00:00").getTime();

function updateCountdown() {
    const now = new Date().getTime();
    const difference = newYearDate - now;

    if (difference <= 0) {
        document.getElementById("days").textContent = "00";
        document.getElementById("hours").textContent = "00";
        document.getElementById("minutes").textContent = "00";
        document.getElementById("seconds").textContent = "00";

        document.querySelector("#countdown h2").textContent =
            "WELCOME TO 2027! ✨";

        return;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((difference / (1000 * 60)) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    document.getElementById("days").textContent = String(days).padStart(2, "0");
    document.getElementById("hours").textContent = String(hours).padStart(2, "0");
    document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
    document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);

// ANIMATED LETTER
const envelope = document.getElementById("envelope");
const typedMessage = document.getElementById("typedMessage");

const letterMessage =
    "May 2027 bring you countless reasons to smile, beautiful memories, new opportunities and happiness. Keep shining and never stop believing in yourself.! ✨";

let letterOpened = false;

envelope.addEventListener("click", () => {
    if (letterOpened) return;

    letterOpened = true;
    envelope.classList.add("open");

    let index = 0;

    function typeLetter() {
        if (index < letterMessage.length) {
            typedMessage.textContent += letterMessage.charAt(index);
            index++;
            setTimeout(typeLetter, 45);
        }
    }

    setTimeout(typeLetter, 700);
});

// FINAL SURPRISE REVEAL
const surpriseBtn = document.getElementById("surpriseBtn");
const finalMessage = document.getElementById("finalMessage");

surpriseBtn.addEventListener("click", () => {
    finalMessage.innerHTML = `
        ✨ A LITTLE WISH FOR YOU ✨
        <br><br>
        May every sunrise bring new hope,
        every moment bring happiness,
        and every dream bring you closer
        to everything you've wished for.
        <br><br>
        Here's to 365 beautiful opportunities!
        <br><br>
        HAPPY NEW YEAR 2027! 💛
    `;

    finalMessage.classList.add("show");
    surpriseBtn.textContent = "SURPRISE REVEALED ✨";
    surpriseBtn.disabled = true;
});

// BACKGROUND MUSIC PLAY / PAUSE
const backgroundMusic = document.getElementById("backgroundMusic");
const musicBtn = document.getElementById("musicBtn");

musicBtn.addEventListener("click", () => {
    if (backgroundMusic.paused) {
        backgroundMusic.play()
            .then(() => {
                musicBtn.textContent = "Ⅱ Pause Music";
            })
            .catch(() => {
                musicBtn.textContent = "Music unavailable";
            });
    } else {
        backgroundMusic.pause();
        musicBtn.textContent = "♫ Play Music";
    }
});