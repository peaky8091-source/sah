// PERSONALIZE YOUR SISTER'S NAME HERE
const sisterName = "Sahana";

// Opening birthday surprise
function startBirthday() {
    document.getElementById("startScreen").style.display = "none";
    document.getElementById("mainContent").style.display = "block";

    document.getElementById("sisterName").innerText =
        sisterName + " ❤️";

    typeMessage();
    createBalloons();
    fireworks();
    burstConfetti();
}

// Typewriter animation
const wish =
"Dear Sister, you are one of the most precious gifts in my life. Thank you for every smile, every memory and every moment. May all your dreams come true! ❤️";

let letter = 0;

function typeMessage() {
    if (letter < wish.length) {
        document.getElementById("typing").innerHTML +=
            wish.charAt(letter);
        letter++;
        setTimeout(typeMessage, 55);
    }
}

// Floating balloons
function createBalloons() {
    const balloons = ["🎈","🎈","💗","🎈","💜"];

    for(let i=0; i<18; i++) {
        let balloon = document.createElement("div");
        balloon.className = "balloon";
        balloon.innerText =
            balloons[Math.floor(Math.random()*balloons.length)];

        balloon.style.left = Math.random()*100 + "vw";
        balloon.style.animationDuration =
            (6+Math.random()*7) + "s";
        balloon.style.animationDelay =
            Math.random()*6 + "s";

        document.body.appendChild(balloon);
    }
}

// Canvas fireworks and confetti
const canvas = document.getElementById("effects");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

let particles = [];

function burstConfetti() {
    for(let i=0; i<180; i++) {
        particles.push({
            x: Math.random()*canvas.width,
            y: Math.random()*canvas.height*.6,
            vx: (Math.random()-.5)*8,
            vy: Math.random()*-7-2,
            size: Math.random()*7+3,
            life: 130,
            color: `hsl(${Math.random()*360},100%,65%)`
        });
    }
}

function fireworks() {
    for(let j=0; j<5; j++) {
        let x = Math.random()*canvas.width;
        let y = Math.random()*canvas.height*.5;

        for(let i=0; i<45; i++) {
            let angle = Math.random()*Math.PI*2;
            let speed = Math.random()*5+2;

            particles.push({
                x:x,
                y:y,
                vx:Math.cos(angle)*speed,
                vy:Math.sin(angle)*speed,
                size:Math.random()*4+2,
                life:90,
                color:`hsl(${Math.random()*360},100%,65%)`
            });
        }
    }
}

function animate() {
    ctx.clearRect(0,0,canvas.width,canvas.height);

    particles.forEach((p,index)=>{
        p.x += p.vx;
        p.y += p.vy;
        p.vy += .035;
        p.life--;

        ctx.globalAlpha = Math.max(0,p.life/130);
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x,p.y,p.size,p.size);

        if(p.life<=0) particles.splice(index,1);
    });

    ctx.globalAlpha = 1;
    requestAnimationFrame(animate);
}
animate();

// Sister photo upload
document.getElementById("photoUpload").addEventListener("change",function(e){
    const file = e.target.files[0];

    if(file) {
        const image = document.getElementById("sisterPhoto");
        image.src = URL.createObjectURL(file);
        image.style.display = "inline-block";
    }
});

// Original gentle synthesized birthday tune
let audioContext;
let musicTimer;
let playing = false;
let noteIndex = 0;

const melody = [
    [523.25, .35], [523.25, .35],
    [587.33, .7], [523.25, .7],
    [698.46, .7], [659.25, 1],
    [523.25, .35], [523.25, .35],
    [587.33, .7], [523.25, .7],
    [783.99, .7], [698.46, 1]
];

function playNote() {
    if(!playing) return;

    if(!audioContext) return;

    const [frequency,duration] = melody[noteIndex];

    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.type = "sine";
    oscillator.frequency.value = frequency;

    gain.gain.setValueAtTime(.0001,audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(.12,audioContext.currentTime+.04);
    gain.gain.exponentialRampToValueAtTime(.0001,audioContext.currentTime+duration);

    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    oscillator.start();
    oscillator.stop(audioContext.currentTime+duration);

    noteIndex = (noteIndex+1)%melody.length;

    musicTimer = setTimeout(playNote,duration*1000);
}

async function toggleMusic() {
    const btn = document.getElementById("musicButton");

    if(!playing) {
        const AudioContextClass =
            window.AudioContext || window.webkitAudioContext;

        if(!AudioContextClass) {
            alert("Audio is not supported in this browser.");
            return;
        }

        audioContext = audioContext || new AudioContextClass();
        await audioContext.resume();

        playing = true;
        btn.innerText = "Pause Music ⏸️";
        playNote();
    } else {
        playing = false;
        clearTimeout(musicTimer);
        btn.innerText = "Play Birthday Music 🎵";
    }
}


// ✨ Custom glowing cursor and sparkle trail (disabled on touch screens)
const magicCursor = document.createElement("div");
magicCursor.id = "magicCursor";
document.body.appendChild(magicCursor);

if (window.matchMedia("(pointer: fine)").matches) {
  let lastSpark = 0;
  document.addEventListener("mousemove", (event) => {
    magicCursor.style.left = event.clientX + "px";
    magicCursor.style.top = event.clientY + "px";
    if (Date.now() - lastSpark > 45) {
      makeCursorSpark(event.clientX, event.clientY);
      lastSpark = Date.now();
    }
  });

  document.querySelectorAll("button, input, .message, .gallery img").forEach(el => {
    el.addEventListener("mouseenter", () => magicCursor.classList.add("hover"));
    el.addEventListener("mouseleave", () => magicCursor.classList.remove("hover"));
  });
}

function makeCursorSpark(x, y) {
  const spark = document.createElement("span");
  spark.className = "cursor-spark";
  spark.textContent = Math.random() > .5 ? "✦" : "✧";
  spark.style.left = x + "px";
  spark.style.top = y + "px";
  document.body.appendChild(spark);
  setTimeout(() => spark.remove(), 850);
}

// Hearts burst wherever the user clicks/taps
document.addEventListener("click", (event) => {
  for (let i = 0; i < 5; i++) {
    const heart = document.createElement("span");
    heart.className = "click-heart";
    heart.textContent = ["💖", "✨", "💕", "🌸"][Math.floor(Math.random() * 4)];
    heart.style.left = (event.clientX + (Math.random() - .5) * 55) + "px";
    heart.style.top = (event.clientY + (Math.random() - .5) * 35) + "px";
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 850);
  }
});

// Extra floating stars in the background
function addTwinkles() {
  const symbols = ["✦", "✧", "✨", "⭐"];
  for (let i = 0; i < 24; i++) {
    const star = document.createElement("span");
    star.className = "twinkle";
    star.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    star.style.left = Math.random() * 100 + "vw";
    star.style.top = Math.random() * 100 + "vh";
    star.style.fontSize = (12 + Math.random() * 20) + "px";
    star.style.animationDelay = (Math.random() * 5) + "s";
    document.body.appendChild(star);
  }
}
addTwinkles();

// Add a surprise message that cycles through sweet wishes
const surpriseLines = [
  "You make every day brighter, dear sister! 🌷",
  "Keep shining like the brightest star! ✨",
  "Wishing you endless smiles and beautiful memories! 💗",
  "You will always be my favourite superstar! 👑"
];
let surpriseIndex = 0;
function showSweetSurprise() {
  let target = document.getElementById("surpriseText");
  if (!target) {
    target = document.createElement("div");
    target.id = "surpriseText";
    const heading = document.querySelector("#mainContent .container h2");
    if (heading) heading.insertAdjacentElement("afterend", target);
    else document.querySelector("#mainContent .container").appendChild(target);
  }
  target.textContent = surpriseLines[surpriseIndex % surpriseLines.length];
  surpriseIndex++;
}
