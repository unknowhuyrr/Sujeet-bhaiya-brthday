/* =========================
   PASSWORD
========================= */

const PASSWORD = "62621762";

function checkPassword() {
  const input = document.getElementById("passwordInput").value.trim();
  const error = document.getElementById("wrongPassword");

  if (input === PASSWORD) {
    error.textContent = "";

    document.getElementById("password").classList.remove("active");
    document.getElementById("intro").classList.add("active");

    startMusic();
  } else {
    error.textContent = "Wrong password 😜 Try again!";
  }
}


/* =========================
   SCREEN NAVIGATION
========================= */

function nextScreen(id) {
  document.querySelectorAll(".screen").forEach(screen => {
    screen.classList.remove("active");
  });

  const target = document.getElementById(id);

  if (target) {
    target.classList.add("active");
  }

  if (id === "tree") {
    startTree();
  }

  if (id === "cake") {
    makeCake();
  }

  if (id === "balloons") {
    createBalloons();
  }
}


/* =========================
   MUSIC
========================= */

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

function startMusic() {
  music.play()
    .then(() => {
      musicBtn.textContent = "🔊";
    })
    .catch(() => {});
}

function toggleMusic() {
  if (music.paused) {
    music.play();
    musicBtn.textContent = "🔊";
  } else {
    music.pause();
    musicBtn.textContent = "🔇";
  }
}


/* =========================
   TREE
========================= */

let treeStarted = false;

function startTree() {
  if (treeStarted) return;

  treeStarted = true;

  const area = document.getElementById("treeHeart");

  const points = [];

  for (let i = 0; i < 80; i++) {
    const t = Math.PI * 2 * i / 80;

    const x = 16 * Math.pow(Math.sin(t), 3);
    const y =
      13 * Math.cos(t) -
      5 * Math.cos(2 * t) -
      2 * Math.cos(3 * t) -
      Math.cos(4 * t);

    points.push({
      x: 50 + x * 2.3,
      y: 43 - y * 2.0
    });
  }

  points.forEach((point, index) => {
    setTimeout(() => {
      const heart = document.createElement("span");

      heart.className = "tree-heart";
      heart.textContent = index % 4 === 0 ? "🌿" : "💗";

      heart.style.left = point.x + "%";
      heart.style.top = point.y + "%";
      heart.style.fontSize = (10 + Math.random() * 9) + "px";

      area.appendChild(heart);

      if (index === points.length - 1) {
        setTimeout(() => {
          document.getElementById("treeBtn").classList.remove("hidden");
        }, 800);
      }
    }, index * 45);
  });
}


/* =========================
   CAKE
========================= */

let candlesOff = 0;
let cakeCreated = false;

function makeCake() {
  if (cakeCreated) return;

  cakeCreated = true;

  const cake = document.getElementById("cakeArea");

  cake.innerHTML = `
    <div>
      <div class="candle" onclick="blowCandle(this)">
        <div class="flame"></div>
      </div>

      <div class="candle" onclick="blowCandle(this)">
        <div class="flame"></div>
      </div>

      <div class="candle" onclick="blowCandle(this)">
        <div class="flame"></div>
      </div>
    </div>

    <div class="cake-layer top"></div>
    <div class="cake-layer middle"></div>
    <div class="cake-layer"></div>
  `;
}

function blowCandle(candle) {
  const flame = candle.querySelector(".flame");

  if (flame.classList.contains("off")) {
    return;
  }

  flame.classList.add("off");
  candlesOff++;

  if (candlesOff === 3) {
    document.getElementById("candleText").textContent =
      "Perfect! 🎉 All candles are out!";

    document.getElementById("cakeBtn").classList.remove("hidden");

    createSparkles();
  }
}


/* =========================
   BALLOONS
========================= */

const wishes = [
  "May every new year of your life bring bigger reasons to smile. ✨",

  "May you always stay healthy, happy and surrounded by good people. ❤️",

  "May your hard work turn every dream into something real. 🌟",

  "May life give you countless moments worth remembering. 🎉",

  "Keep smiling, keep growing and keep being the amazing senior you are. 😄",

  "May this year be full of success, peace, laughter and great memories. 🫶"
];

let popped = 0;
let balloonsCreated = false;

function createBalloons() {
  if (balloonsCreated) return;

  balloonsCreated = true;

  const area = document.getElementById("balloonArea");

  wishes.forEach((wish, index) => {
    const balloon = document.createElement("div");

    balloon.className = "balloon";

    balloon.style.left =
      (5 + Math.random() * 80) + "%";

    balloon.style.top =
      (20 + Math.random() * 55) + "%";

    balloon.style.animationDelay =
      (Math.random() * 1.5) + "s";

    balloon.dataset.wish = wish;

    balloon.onclick = function () {
      popBalloon(this);
    };

    area.appendChild(balloon);
  });
}

function popBalloon(balloon) {
  const wish = balloon.dataset.wish;

  balloon.remove();

  popped++;

  showWish(wish);

  if (popped === wishes.length) {
    setTimeout(() => {
      document.getElementById("balloonBtn").classList.remove("hidden");
    }, 500);
  }
}

function showWish(text) {
  document.getElementById("popupWish").textContent = text;

  document.getElementById("wishPopup").classList.add("show");
}

function closeWish() {
  document.getElementById("wishPopup").classList.remove("show");
}


/* =========================
   PHOTOS
========================= */

const photos = [
  "assets/photo1.jpg",
  "assets/photo2.jpg",
  "assets/photo3.jpg",
  "assets/photo4.jpg",
  "assets/photo5.jpg"
];

let currentPhoto = 0;

function updatePhoto() {
  const image = document.getElementById("mainPhoto");

  image.src = photos[currentPhoto];

  document.getElementById("photoCount").textContent =
    `${currentPhoto + 1} / ${photos.length}`;

  if (currentPhoto === photos.length - 1) {
    document.getElementById("photoBtn").classList.remove("hidden");
  }
}

function nextPhoto() {
  if (currentPhoto < photos.length - 1) {
    currentPhoto++;
    updatePhoto();
  }
}

function previousPhoto() {
  if (currentPhoto > 0) {
    currentPhoto--;
    updatePhoto();
  }
}


/* =========================
   SWIPE
========================= */

let touchStartX = 0;

function touchStart(event) {
  touchStartX = event.changedTouches[0].screenX;
}

function touchEnd(event) {
  const touchEndX = event.changedTouches[0].screenX;

  const difference = touchStartX - touchEndX;

  if (Math.abs(difference) < 50) {
    return;
  }

  if (difference > 0) {
    nextPhoto();
  } else {
    previousPhoto();
  }
}


/* =========================
   VIDEO + MUSIC
========================= */

const video = document.getElementById("catVideo");

video.addEventListener("play", () => {
  if (!music.paused) {
    music.pause();
  }
});

video.addEventListener("ended", () => {
  startMusic();
});


/* =========================
   GIFT
========================= */

let giftOpened = false;

function revealGift() {
  if (giftOpened) return;

  giftOpened = true;

  document.getElementById("giftBox").textContent = "🎉";

  document.getElementById("giftTitle").textContent =
    "A little message for you ❤️";

  document.getElementById("giftMessage").classList.remove("hidden");
}


/* =========================
   FINAL
========================= */

function showFinal() {
  nextScreen("final");

  createFinalBalloons();
  createSparkles();
}

function createFinalBalloons() {
  const area = document.getElementById("finalBalloons");

  const emojis = ["🎈", "🎈", "💗", "🎈", "✨", "🎈"];

  for (let i = 0; i < 20; i++) {
    const balloon = document.createElement("div");

    balloon.className = "final-balloon";

    balloon.textContent =
      emojis[Math.floor(Math.random() * emojis.length)];

    balloon.style.left =
      Math.random() * 95 + "%";

    balloon.style.animationDelay =
      Math.random() * 5 + "s";

    area.appendChild(balloon);
  }
}


/* =========================
   SPARKLES
========================= */

function createSparkles() {
  for (let i = 0; i < 25; i++) {
    const sparkle = document.createElement("div");

    sparkle.textContent = "✨";

    sparkle.style.position = "fixed";
    sparkle.style.left = Math.random() * 100 + "%";
    sparkle.style.top = Math.random() * 100 + "%";
    sparkle.style.zIndex = "3000";
    sparkle.style.pointerEvents = "none";
    sparkle.style.fontSize = "20px";

    document.body.appendChild(sparkle);

    setTimeout(() => {
      sparkle.remove();
    }, 1200);
  }
}
