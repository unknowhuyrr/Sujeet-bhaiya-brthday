// ===============================
// PASSWORD
// ===============================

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


// ===============================
// SCREEN NAVIGATION
// ===============================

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


// ===============================
// MUSIC
// ===============================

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


// ===============================
// TREE
// ===============================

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
            13 * Math.cos(t)
            - 5 * Math.cos(2 * t)
            - 2 * Math.cos(3 * t)
            - Math.cos(4 * t);

        points.push({
            x: 50 + x * 2.3,
            y: 43 - y * 2
        });
    }

    points.forEach((point, index) => {

        setTimeout(() => {

            const heart = document.createElement("span");

            heart.className = "tree-heart";

            heart.textContent =
                index % 4 === 0 ? "🌿" : "💗";

            heart.style.left = point.x + "%";
            heart.style.top = point.y + "%";

            heart.style.fontSize =
                (10 + Math.random() * 9) + "px";

            area.appendChild(heart);

            if (index === points.length - 1) {

                setTimeout(() => {
                    document
                        .getElementById("treeBtn")
                        .classList.remove("hidden");
                }, 800);

            }

        }, index * 45);

    });
}


// ===============================
// CAKE
// ===============================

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

        document
            .getElementById("cake
