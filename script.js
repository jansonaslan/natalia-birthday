
/* =========================
   PAGE NAVIGATION
========================= */

function goToPage(pageId) {

    const pages = document.querySelectorAll(".page");

    pages.forEach(page => {
        page.classList.remove("active");
    });

    const selectedPage = document.getElementById(pageId);

    if (selectedPage) {
        selectedPage.classList.add("active");
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* =========================
   BLOW THE CANDLE
========================= */

let candleBlown = false;

function blowCandle() {

    const flame = document.getElementById("flame");
    const wishText = document.getElementById("wishText");
    const wishButton = document.getElementById("wishButton");

    if (candleBlown) {
        return;
    }

    flame.classList.add("off");

    wishText.innerHTML =
        "May all your wishes come true, Cantikkuu! ❤️";

    wishButton.innerHTML =
        "Your wish is sent! ✨";

    candleBlown = true;

    // Efek hati setelah lilin ditiup
    for (let i = 0; i < 15; i++) {
        createHeart();
    }

}


/* =========================
   OPEN GIFT BOX
========================= */

let giftOpened = false;

function openGift() {

    const giftContainer =
        document.getElementById("giftContainer");

    const giftHint =
        document.getElementById("giftHint");

    const letterButton =
        document.getElementById("letterButton");

    if (giftOpened) {
        return;
    }

    giftContainer.classList.add("open");

    giftHint.innerHTML =
        "Surprise! A special letter for you! 💗";

    giftOpened = true;

    // Tampilkan tombol surat setelah animasi
    setTimeout(() => {

        letterButton.classList.remove("hidden");

    }, 900);

}


/* =========================
   FLOATING HEARTS
========================= */

const heartsContainer =
    document.getElementById("backgroundHearts");

function createHeart() {

    const heart = document.createElement("div");

    heart.classList.add("floating-heart");

    heart.innerHTML = "♥";

    heart.style.left =
        Math.random() * 100 + "vw";

    heart.style.fontSize =
        (Math.random() * 20 + 10) + "px";

    heart.style.animationDuration =
        (Math.random() * 5 + 6) + "s";

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 11000);

}

// Hati muncul secara berkala
setInterval(createHeart, 700);


/* =========================
   BACKGROUND MUSIC
========================= */

const backgroundMusic =
    document.getElementById("backgroundMusic");

const musicButton =
    document.getElementById("musicButton");

let musicPlaying = false;

function toggleMusic() {

    if (!musicPlaying) {

        backgroundMusic.play()
            .then(() => {

                musicPlaying = true;

                musicButton.innerHTML =
                    "♫ Music ON";

            })
            .catch(error => {

                alert(
                    "Musik belum bisa diputar. Pastikan file music.mp3 tersedia."
                );

            });

    } else {

        backgroundMusic.pause();

        musicPlaying = false;

        musicButton.innerHTML =
            "♫ Music OFF";

    }

}
