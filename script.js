function showMessage() {
  document.getElementById("message").innerHTML =
  "💖 Happy Birthday My Cute Bunny Mannat! 🎂🎉 Wishing you endless happiness, smiles and love. You are truly special! 🌸🐰✨";
}
// Loading Screen
window.addEventListener("load", () => {
  setTimeout(() => {
    document.querySelector(".loader").style.opacity = "0";
    setTimeout(() => {
      document.querySelector(".loader").style.display = "none";
    }, 500);
  }, 1800);
});

// Background Music
const music = document.getElementById("bgMusic");

function playMusic() {
  music.play().catch(() => {});
}

// Floating Hearts
function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerHTML = "💖";

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = Math.random() * 20 + 20 + "px";
  heart.style.animationDuration = Math.random() * 3 + 4 + "s";

  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 7000);
}

setInterval(createHeart, 400);
// Falling Hearts Animation
function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerHTML = "💖";

  heart.style.left = Math.random() * window.innerWidth + "px";
  heart.style.animationDuration = (3 + Math.random() * 3) + "s";
  heart.style.fontSize = (15 + Math.random() * 20) + "px";

  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 6000);
}

setInterval(createHeart, 300);
// Touch Sparkle Effect
function createSparkle(x, y) {
  const sparkle = document.createElement("div");
  sparkle.classList.add("sparkle");

  sparkle.style.left = x + "px";
  sparkle.style.top = y + "px";

  document.body.appendChild(sparkle);

  setTimeout(() => {
    sparkle.remove();
  }, 800);
}

document.addEventListener("touchmove", (e) => {
  const touch = e.touches[0];
  createSparkle(touch.clientX, touch.clientY);
});

document.addEventListener("touchstart", (e) => {
  const touch = e.touches[0];
  for (let i = 0; i < 5; i++) {
    setTimeout(() => {
      createSparkle(
        touch.clientX + (Math.random() * 20 - 10),
        touch.clientY + (Math.random() * 20 - 10)
      );
    }, i * 50);
  }
});
// Floating Balloons
const balloons = ["🎈", "🎉", "🎀"];

function createBalloon() {
  const balloon = document.createElement("div");
  balloon.classList.add("balloon");

  balloon.innerHTML = balloons[Math.floor(Math.random() * balloons.length)];

  balloon.style.left = Math.random() * window.innerWidth + "px";
  balloon.style.animationDuration = (6 + Math.random() * 4) + "s";

  document.body.appendChild(balloon);

  setTimeout(() => {
    balloon.remove();
  }, 10000);
}

setInterval(createBalloon, 1200);
// Floating hearts
setInterval(() => {
  const heart = document.createElement("div");
  heart.innerHTML = "💖";
  heart.style.position = "fixed";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.top = "100vh";
  heart.style.fontSize = (20 + Math.random() * 20) + "px";
  heart.style.pointerEvents = "none";
  heart.style.zIndex = "9999";
  heart.style.transition = "transform 5s linear, opacity 5s linear";
  document.body.appendChild(heart);

  setTimeout(() => {
    heart.style.transform = "translateY(-120vh)";
    heart.style.opacity = "0";
  }, 100);

  setTimeout(() => {
    heart.remove();
  }, 5200);
}, 700);
// Floating hearts
function createHeart() {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.innerHTML = "💖";

  heart.style.left = Math.random() * window.innerWidth + "px";
  heart.style.fontSize = (20 + Math.random() * 20) + "px";
  heart.style.animationDuration = (4 + Math.random() * 3) + "s";

  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 7000);
}

setInterval(createHeart, 500);
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    backToTop.style.display = "block";
  } else {
    backToTop.style.display = "none";
  }
});

backToTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});
function openGift() {
    const message = document.getElementById("giftMessage");
    message.classList.remove("hidden");
}
// Ending animation
window.addEventListener("scroll", () => {
    const ending = document.getElementById("endingText");

    if (!ending) return;

    const position = ending.getBoundingClientRect().top;

    if (position < window.innerHeight - 100) {
        ending.style.transform = "scale(1.1)";
        ending.style.transition = "0.8s";
    }
});
// Cursor Sparkle Effect
document.addEventListener("mousemove", (e) => {
    const sparkle = document.createElement("span");

    sparkle.innerHTML = "✨";
    sparkle.style.position = "fixed";
    sparkle.style.left = e.clientX + "px";
    sparkle.style.top = e.clientY + "px";
    sparkle.style.pointerEvents = "none";
    sparkle.style.fontSize = "14px";
    sparkle.style.zIndex = "9999";
    sparkle.style.animation = "sparkleFade 0.8s linear";

    document.body.appendChild(sparkle);

    setTimeout(() => {
        sparkle.remove();
    }, 800);
});