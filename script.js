const PASSWORD = "62621762";

let musicPlaying = false;
let giftOpened = false;

let candleCount = 3;
let poppedBalloons = 0;

let currentPhoto = 0;
let startX = 0;

const photos = [
    "abhiraj1.jpg",
    "abhiraj2.jpg",
    "abhiraj3.jpg",
    "abhiraj4.jpg",
    "abhiraj5.jpg"
];

const wishes = [
    "May every new year of your life bring bigger reasons to smile. ✨",
    "May you always stay healthy, happy and surrounded by good people. ❤️",
    "May your hard work turn every dream into something real. 🌟",
    "May life give you countless moments worth remembering. 🎉",
    "Keep smiling, keep growing and keep being the amazing friend you are. 😄",
    "May this year be full of success, peace, laughter and great memories. 🫶"
];


// PASSWORD
function checkPassword() {

    const input = document.getElementById("passwordInput");
    const error = document.getElementById("wrongPassword");

    if (input.value === PASSWORD) {

        error.textContent = "";

        nextScreen("intro");

        startMusic();

    } else {

        error.textContent = "Wrong password 😭 Try again!";
        input.value = "";

    }
}


// SCREEN CHANGE
function nextScreen(id) {

    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.remove("active");
    });

    const target = document.getElementById(id);

    if (target) {
        target.classList.add("active");
    }

    updateMission(id);

    if (id === "tree") {
        setTimeout(growTree, 500);
    }

    if (id === "cake") {
        createCake();
    }

    if (id === "balloons") {
        createBalloons();
    }

    if (id === "photos") {
        currentPhoto = 0;
        updatePhoto();
    }
}


// MISSION TEXT
function updateMission(id) {

    const level = document.getElementById("levelText");

    const missions = {
        password: "PRIVATE MISSION",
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

    level.textContent = missions[id] || "BIRTHDAY MISSION";
}


// MUSIC
function startMusic() {

    const music = document.getElementById("bgMusic");

    music.play()
        .then(() => {
            musicPlaying = true;
            document.getElementById("musicBtn").textContent = "🔊";
        })
        .catch(() => {
            musicPlaying = false;
        });
}


function toggleMusic() {

    const music = document.getElementById("bgMusic");

    if (music.paused) {

        music.play();
        musicPlaying = true;
        document.getElementById("musicBtn").textContent = "🔊";

    } else {

        music.pause();
        musicPlaying = false;
        document.getElementById("musicBtn").textContent = "🔇";

    }
}


// TREE
function growTree() {

    const tree = document.getElementById("treeHeart");

    tree.innerHTML = '<div class="tree-trunk"></div>';

    let hearts = 0;

    const interval = setInterval(() => {

        const heart = document.createElement("span");

        heart.className = "tree-heart";

        const angle = (hearts / 16) * Math.PI * 2;

        const x = 100 + Math.sin(angle) * 75;
        const y = 85 - Math.cos(angle) * 65;

        heart.style.left = x + "px";
        heart.style.top = y + "px";

        heart.textContent = "❤️";

        tree.appendChild(heart);

        hearts++;

        if (hearts >= 16) {

            clearInterval(interval);

            setTimeout(() => {

                document
                    .getElementById("treeBtn")
                    .classList.remove("hidden");

            }, 500);
        }

    }, 150);
}


// CAKE
function createCake() {

    const area = document.getElementById("cakeArea");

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

    candleCount = 3;

    document.getElementById("candleText").textContent =
        "3 candles remaining 🕯️";

    document.getElementById("cakeBtn")
        .classList.add("hidden");
}


function blowCandle(flame) {

    if (flame.classList.contains("off")) {
        return;
    }

    flame.classList.add("off");

    candleCount--;

    if (candleCount > 0) {

        document.getElementById("candleText").textContent =
            candleCount + " candles remaining 🕯️";

    } else {

        document.getElementById("candleText").textContent =
            "All candles are out! 🎉";

        document.getElementById("cakeBtn")
            .classList.remove("hidden");

        createCakeSparkles();
    }
}


// BALLOONS
function createBalloons() {

    const area = document.getElementById("balloonArea");

    area.innerHTML = "";

    poppedBalloons = 0;

    document.getElementById("balloonBtn")
        .classList.add("hidden");

    const colors = [
        "pink",
        "purple",
        "blue",
        "yellow",
        "green",
        "orange"
    ];

    colors.forEach((color, index) => {

        const balloon = document.createElement("div");

        balloon.className = "balloon " + color;

        balloon.textContent = "🎈";

        balloon.style.animationDelay =
            (index * 0.15) + "s";

        balloon.onclick = () => popBalloon(balloon, index);

        area.appendChild(balloon);
    });
}


function popBalloon(balloon, index) {

    if (balloon.classList.contains("popped")) {
        return;
    }

    balloon.classList.add("popped");

    poppedBalloons++;

    const wish =
        wishes[index % wishes.length];

    document.getElementById("popupWish").textContent =
        wish;

    document.getElementById("wishPopup")
        .classList.add("show");

    if (poppedBalloons === 6) {

        setTimeout(() => {

            document.getElementById("balloonBtn")
                .classList.remove("hidden");

        }, 600);
    }
}


function closeWish() {

    document.getElementById("wishPopup")
        .classList.remove("show");
}


// PHOTOS
function updatePhoto() {

    const photo = document.getElementById("mainPhoto");

    photo.src = photos[currentPhoto];

    document.getElementById("photoCount").textContent =
        (currentPhoto + 1) + " / " + photos.length;

    if (currentPhoto === photos.length - 1) {

        document.getElementById("photoBtn")
            .classList.remove("hidden");

    } else {

        document.getElementById("photoBtn")
            .classList.add("hidden");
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


function touchStart(event) {

    startX = event.changedTouches[0].screenX;
}


function touchEnd(event) {

    const endX =
        event.changedTouches[0].screenX;

    const difference =
        startX - endX;

    if (difference > 50) {

        nextPhoto();

    } else if (difference < -50) {

        previousPhoto();
    }
}


// VIDEO
const video = document.getElementById("catVideo");

video.addEventListener("play", () => {

    const music = document.getElementById("bgMusic");

    music.pause();

});


video.addEventListener("ended", () => {

    startMusic();

});


// GIFT
function revealGift() {

    if (giftOpened) {
        return;
    }

    giftOpened = true;

    document.getElementById("giftBox").textContent = "🎉";

    document.getElementById("giftTitle").textContent =
        "A little message for you ❤️";

    document.getElementById("giftInstruction").textContent =
        "A special message from your friend...";

    document.getElementById("giftMessage")
        .classList.remove("hidden");
}


function showFinal() {

    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.remove("active");
    });

    document.getElementById("final")
        .classList.add("active");

    document.getElementById("levelText").textContent =
        "MISSION COMPLETE 🏆";

    createFinalBalloons();

    createSparkles();
}


// FINAL BALLOONS
function createFinalBalloons() {

    const area =
        document.getElementById("finalBalloons");

    area.innerHTML = "";

    for (let i = 0; i < 18; i++) {

        const balloon =
            document.createElement("span");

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


// SPARKLES
function createSparkles() {

    const final =
        document.getElementById("final");

    for (let i = 0; i < 35; i++) {

        const sparkle =
            document.createElement("span");

        sparkle.className = "sparkle";

        sparkle.textContent = "✦";

        sparkle.style.left =
            Math.random() * 100 + "%";

        sparkle.style.top =
            Math.random() * 100 + "%";

        sparkle.style.animationDelay =
            Math.random() * 2 + "s";

        final.appendChild(sparkle);
    }
}


function createCakeSparkles() {

    const cake =
        document.getElementById("cakeArea");

    for (let i = 0; i < 12; i++) {

        const sparkle =
            document.createElement("span");

        sparkle.className =
            "cake-sparkle";

        sparkle.textContent = "✨";

        sparkle.style.left =
            Math.random() * 100 + "%";

        sparkle.style.top =
            Math.random() * 100 + "%";

        cake.appendChild(sparkle);
    }
}
