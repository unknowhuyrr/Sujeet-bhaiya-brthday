const PASSWORD = "62621762";

let giftOpened = false;
let musicStarted = false;

let candlesLeft = 3;
let balloonsLeft = 6;

let currentPhoto = 0;
let maxPhotoSeen = 0;

let touchStartX = 0;


/* =========================
   PASSWORD
========================= */

function checkPassword() {

    const input = document.getElementById("passwordInput");
    const wrong = document.getElementById("wrongPassword");

    if (input.value === PASSWORD) {

        wrong.textContent = "";

        nextScreen("intro");

        startMusic();

    } else {

        wrong.textContent = "Wrong password. Try again! ❌";

        input.value = "";

    }
}


/* =========================
   MUSIC
========================= */

function startMusic() {

    const music = document.getElementById("bgMusic");

    if (!music) return;

    music.volume = 0.5;

    music.play()
        .then(() => {
            musicStarted = true;
        })
        .catch(() => {
            musicStarted = false;
        });
}


function toggleMusic() {

    const music = document.getElementById("bgMusic");
    const button = document.getElementById("musicBtn");

    if (!music) return;

    if (music.paused) {

        music.play();
        button.textContent = "🔊";

    } else {

        music.pause();
        button.textContent = "🔇";

    }
}


/* =========================
   SCREEN CHANGE
========================= */

function nextScreen(id) {

    document
        .querySelectorAll(".screen")
        .forEach(screen => {
            screen.classList.remove("active");
        });

    const screen = document.getElementById(id);

    if (!screen) return;

    screen.classList.add("active");

    updateMission(id);

    if (id === "tree") {
        startTree();
    }

    if (id === "cake") {
        createCake();
    }

    if (id === "balloons") {
        createBalloons();
    }

    if (id === "photos") {
        showPhoto();
    }

    if (id === "clip") {
        setupVideo();
    }

}


/* =========================
   MISSION TEXT
========================= */

function updateMission(id) {

    const level = document.getElementById("levelText");

    if (!level) return;

    const missions = {

        password: "MISSION 1",
        intro: "MISSION 1",
        wish: "MISSION 2",
        tree: "MISSION 3",
        cake: "MISSION 4",
        balloons: "MISSION 5",
        photos: "MISSION 6",
        clip: "MISSION 7",
        gift: "FINAL MISSION",
        final: "MISSION COMPLETE 🏆"

    };

    level.textContent = missions[id] || "";

}


/* =========================
   TREE
========================= */

function startTree() {

    const area = document.getElementById("treeHeart");
    const button = document.getElementById("treeBtn");

    if (!area) return;

    area.innerHTML =
        '<div class="tree-trunk"></div>';

    if (button) {
        button.classList.add("hidden");
    }

    let count = 0;

    const timer = setInterval(() => {

        const heart = document.createElement("span");

        heart.className = "tree-heart";
        heart.textContent = "❤️";

        const angle =
            (count / 24) * Math.PI * 2;

        const x =
            Math.sin(angle) * 95;

        const y =
            Math.cos(angle) * 65;

        heart.style.left =
            `calc(50% + ${x}px)`;

        heart.style.top =
            `${80 + y}px`;

        area.appendChild(heart);

        count++;

        if (count >= 24) {

            clearInterval(timer);

            if (button) {
                button.classList.remove("hidden");
            }

        }

    }, 100);

}


/* =========================
   CAKE
========================= */

function createCake() {

    const area = document.getElementById("cakeArea");

    if (!area) return;

    candlesLeft = 3;

    area.innerHTML = `
        <div class="cake">

            <div class="candles">

                <div class="candle">
                    <span class="flame" onclick="blowCandle(this)"></span>
                </div>

                <div class="candle">
                    <span class="flame" onclick="blowCandle(this)"></span>
                </div>

                <div class="candle">
                    <span class="flame" onclick="blowCandle(this)"></span>
                </div>

            </div>

            <div class="cake-top"></div>
            <div class="cake-middle"></div>
            <div class="cake-bottom"></div>

        </div>
    `;

    updateCandleText();

    document
        .getElementById("cakeBtn")
        .classList.add("hidden");
}


function blowCandle(flame) {

    if (!flame || flame.classList.contains("out")) {
        return;
    }

    flame.classList.add("out");

    candlesLeft--;

    updateCandleText();

    if (candlesLeft === 0) {

        document
            .getElementById("cakeBtn")
            .classList.remove("hidden");

        createSparkles();

    }

}


function updateCandleText() {

    const text =
        document.getElementById("candleText");

    if (!text) return;

    if (candlesLeft > 0) {

        text.textContent =
            `${candlesLeft} candles remaining 🕯️`;

    } else {

        text.textContent =
            "All candles are out! 🎉🎂";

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

    "Keep smiling, keep growing and keep being the amazing friend you are. 😄",

    "May this year be full of success, peace, laughter and great memories. 🫶"

];


function createBalloons() {

    const area =
        document.getElementById("balloonArea");

    if (!area) return;

    area.innerHTML = "";

    balloonsLeft = 6;

    const colors = [
        "pink",
        "purple",
        "blue",
        "yellow",
        "red",
        "green"
    ];

    for (let i = 0; i < 6; i++) {

        const balloon =
            document.createElement("div");

        balloon.className =
            `balloon ${colors[i]}`;

        balloon.innerHTML = `
            <span>🎈</span>
        `;

        balloon.onclick =
            () => popBalloon(balloon, i);

        area.appendChild(balloon);

    }

    document
        .getElementById("balloonBtn")
        .classList.add("hidden");

}


function popBalloon(balloon, index) {

    if (!balloon || balloon.classList.contains("popped")) {
        return;
    }

    balloon.classList.add("popped");

    balloonsLeft--;

    showWish(wishes[index]);

}


function showWish(message) {

    const popup =
        document.getElementById("wishPopup");

    const text =
        document.getElementById("popupWish");

    if (!popup || !text) return;

    text.textContent = message;

    popup.classList.add("show");

}


function closeWish() {

    const popup =
        document.getElementById("wishPopup");

    popup.classList.remove("show");

    if (balloonsLeft === 0) {

        document
            .getElementById("balloonBtn")
            .classList.remove("hidden");

        createSparkles();

    }

}


/* =========================
   PHOTOS
========================= */

const photos = [

    "abhiraj1.jpeg",
    "abhiraj2.jpeg",
    "abhiraj3.jpeg",
    "abhiraj4.jpeg",
    "abhiraj5.jpeg"

];


function showPhoto() {

    const image =
        document.getElementById("mainPhoto");

    const count =
        document.getElementById("photoCount");

    if (!image) return;

    image.src = photos[currentPhoto];

    if (count) {
        count.textContent =
            `${currentPhoto + 1} / ${photos.length}`;
    }

    if (currentPhoto > maxPhotoSeen) {
        maxPhotoSeen = currentPhoto;
    }

    if (maxPhotoSeen === photos.length - 1) {

        document
            .getElementById("photoBtn")
            .classList.remove("hidden");

    }

}


function nextPhoto() {

    if (currentPhoto < photos.length - 1) {

        currentPhoto++;

        showPhoto();

    }

}


function previousPhoto() {

    if (currentPhoto > 0) {

        currentPhoto--;

        showPhoto();

    }

}


function touchStart(event) {

    touchStartX =
        event.changedTouches[0].screenX;

}


function touchEnd(event) {

    const endX =
        event.changedTouches[0].screenX;

    const difference =
        touchStartX - endX;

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
   VIDEO
========================= */

function setupVideo() {

    const video =
        document.getElementById("catVideo");

    const music =
        document.getElementById("bgMusic");

    if (!video) return;

    video.onplay = function () {

        if (music) {
            music.pause();
        }

    };

    video.onended = function () {

        if (music && musicStarted) {
            music.play().catch(() => {});
        }

    };

}


/* =========================
   GIFT
========================= */

function revealGift() {

    if (giftOpened) return;

    giftOpened = true;

    const box =
        document.getElementById("giftBox");

    const title =
        document.getElementById("giftTitle");

    const instruction =
        document.getElementById("giftInstruction");

    const message =
        document.getElementById("giftMessage");

    if (box) {
        box.textContent = "🎉";
    }

    if (title) {
        title.textContent =
            "A little message for you ❤️";
    }

    if (instruction) {
        instruction.textContent =
            "From your friend Aman 😄";
    }

    if (message) {

        message.classList.remove("hidden");

        /* Force message to appear */
        message.style.display = "block";

    }

    createSparkles();

}


function showFinal() {

    document
        .querySelectorAll(".screen")
        .forEach(screen => {
            screen.classList.remove("active");
        });

    const finalScreen =
        document.getElementById("final");

    if (finalScreen) {
        finalScreen.classList.add("active");
    }

    const level =
        document.getElementById("levelText");

    if (level) {
        level.textContent =
            "MISSION COMPLETE 🏆";
    }

    createFinalBalloons();

    createSparkles();

}


/* =========================
   SPARKLES
========================= */

function createSparkles() {

    for (let i = 0; i < 15; i++) {

        const sparkle =
            document.createElement("div");

        sparkle.className = "sparkle";

        sparkle.textContent = "✨";

        sparkle.style.left =
            Math.random() * 100 + "vw";

        sparkle.style.top =
            Math.random() * 100 + "vh";

        document.body.appendChild(sparkle);

        setTimeout(() => {
            sparkle.remove();
        }, 1800);

    }

}


/* =========================
   FINAL BALLOONS
========================= */

function createFinalBalloons() {

    const area =
        document.getElementById("finalBalloons");

    if (!area) return;

    area.innerHTML = "";

    for (let i = 0; i < 18; i++) {

        const balloon =
            document.createElement("div");

        balloon.className =
            "final-balloon";

        balloon.textContent = "🎈";

        balloon.style.left =
            Math.random() * 100 + "%";

        balloon.style.animationDelay =
            Math.random() * 2 + "s";

        area.appendChild(balloon);

    }

}


/* =========================
   PASSWORD ENTER KEY
========================= */

document.addEventListener("DOMContentLoaded", function () {

    const input =
        document.getElementById("passwordInput");

    if (input) {

        input.addEventListener("keydown", function (event) {

            if (event.key === "Enter") {
                checkPassword();
            }

        });

    }

});
