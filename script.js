const PASSWORD = "62621762";

function checkPassword() {
    const input = document.getElementById("passwordInput").value.trim();

    if (input === PASSWORD) {
        document.getElementById("password").classList.remove("active");
        document.getElementById("intro").classList.add("active");

        startMusic();
    } else {
        document.getElementById("wrongPassword").textContent =
            "Wrong password 😜 Try again!";
    }
}


// MUSIC
const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

function startMusic() {
    music.play().catch(() => {});
    musicBtn.textContent = "🔊";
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


// SCREEN NAVIGATION
function nextScreen(id) {

    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.remove("active");
    });

    document.getElementById(id).classList.add("active");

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


// TREE
let treeStarted = false;

function startTree() {

    if (treeStarted) return;

    treeStarted = true;

    const area = document.getElementById("treeHeart");

    for (let i = 0; i < 80; i++) {

        const t = Math.PI * 2 * i / 80;

        const x = 16 * Math.pow(Math.sin(t), 3);

        const y =
            13 * Math.cos(t)
            - 5 * Math.cos(2 * t)
            - 2 * Math.cos(3 * t)
            - Math.cos(4 * t);

        setTimeout(() => {

            const heart = document.createElement("span");

            heart.className = "tree-heart";

            heart.textContent = i % 4 === 0 ? "🌿" : "💗";

            heart.style.left = (50 + x * 2.3) + "%";
            heart.style.top = (43 - y * 2) + "%";

            area.appendChild(heart);

            if (i === 79) {
                setTimeout(() => {
                    document.getElementById("treeBtn")
                        .classList.remove("hidden");
                }, 800);
            }

        }, i * 45);
    }
}


// CAKE
let candlesOff = 0;
let cakeCreated = false;

function makeCake() {

    if (cakeCreated) return;

    cakeCreated = true;

    document.getElementById("cakeArea").innerHTML = `
        <div class="candles">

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

    if (flame.classList.contains("off")) return;

    flame.classList.add("off");

    candlesOff++;

    document.getElementById("candleText").textContent =
        (3 - candlesOff) + " candles remaining 🕯️";

    if (candlesOff === 3) {

        document.getElementById("candleText").textContent =
            "Perfect! 🎉 All candles are out!";

        document.getElementById("cakeBtn")
            .classList.remove("hidden");

        createSparkles();
    }
}


// BALLOONS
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

    wishes.forEach(wish => {

        const balloon = document.createElement("div");

        balloon.className = "balloon";

        balloon.style.left =
            (5 + Math.random() * 80) + "%";

        balloon.style.top =
            (20 + Math.random() * 55) + "%";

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
            document.getElementById("balloonBtn")
                .classList.remove("hidden");
        }, 500);
    }
}

function showWish(text) {

    document.getElementById("popupWish").textContent = text;

    document.getElementById("wishPopup")
        .classList.add("show");
}

function closeWish() {

    document.getElementById("wishPopup")
        .classList.remove("show");
}


// PHOTOS
const photos = [
    "photo1.jpeg",
    "photo2.jpeg",
    "photo3.jpeg",
    "photo4.jpeg",
    "photo5.jpeg"
];

let currentPhoto = 0;

function updatePhoto() {

    document.getElementById("mainPhoto").src =
        photos[currentPhoto];

    document.getElementById("photoCount").textContent =
        `${currentPhoto + 1} / ${photos.length}`;

    if (currentPhoto === photos.length - 1) {
        document.getElementById("photoBtn")
            .classList.remove("hidden");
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


// SWIPE
let touchStartX = 0;

function touchStart(event) {
    touchStartX = event.changedTouches[0].screenX;
}

function touchEnd(event) {

    const touchEndX =
        event.changedTouches[0].screenX;

    const difference =
        touchStartX - touchEndX;

    if (Math.abs(difference) < 50) return;

    if (difference > 0) {
        nextPhoto();
    } else {
        previousPhoto();
    }
}


// VIDEO
const video = document.getElementById("catVideo");

video.addEventListener("play", () => {

    if (!music.paused) {
        music.pause();
        musicBtn.textContent = "🔇";
    }

});

video.addEventListener("ended", () => {
    startMusic();
});


// GIFT
// ===============================
// GIFT
// ===============================

let giftOpened = false;

function revealGift() {

    if (giftOpened) return;

    giftOpened = true;

    document.getElementById("giftBox").textContent = "🎉";

    document.getElementById("giftTitle").textContent =
        "A little message for you ❤️";

    document.getElementById("giftInstruction").textContent =
        "One last surprise is waiting...";

    document.getElementById("giftMessage")
        .classList.remove("hidden");
}


// ===============================
// FINAL SURPRISE
// ===============================

function showFinal() {

    // Hide every screen
    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.remove("active");
    });

    // Show final screen
    const finalScreen = document.getElementById("final");

    if (finalScreen) {
        finalScreen.classList.add("active");
    }

    // Update mission text
    const levelText = document.getElementById("levelText");

    if (levelText) {
        levelText.textContent = "MISSION COMPLETE 🏆";
    }

    createFinalBalloons();
    createSparkles();
}


// ===============================
// FINAL BALLOONS
// ===============================

function createFinalBalloons() {

    const area = document.getElementById("finalBalloons");

    if (!area) return;

    area.innerHTML = "";

    const emojis = [
        "🎈",
        "🎈",
        "💗",
        "🎈",
        "✨",
        "🎉"
    ];

    for (let i = 0; i < 25; i++) {

        const balloon = document.createElement("div");

        balloon.className = "final-balloon";

        balloon.textContent =
            emojis[Math.floor(Math.random() * emojis.length)];

        balloon.style.left =
            Math.random() * 95 + "%";

        balloon.style.animationDelay =
            Math.random() * 4 + "s";

        area.appendChild(balloon);
    }
}


// ===============================
// SPARKLES
// ===============================

function createSparkles() {

    for (let i = 0; i < 30; i++) {

        const sparkle = document.createElement("div");

        sparkle.textContent = "✨";

        sparkle.style.position = "fixed";
        sparkle.style.left = Math.random() * 100 + "%";
        sparkle.style.top = Math.random() * 100 + "%";
        sparkle.style.zIndex = "9999";
        sparkle.style.pointerEvents = "none";
        sparkle.style.fontSize = "20px";

        document.body.appendChild(sparkle);

        setTimeout(() => {
            sparkle.remove();
        }, 1500);
    }
}
