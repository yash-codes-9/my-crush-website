const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const answer = document.getElementById("answer");
const loveMusic = document.getElementById("loveMusic");
const loveMessage = document.getElementById("loveMessage");
const card = document.querySelector(".card");


// ❤️ YES BUTTON

yesBtn.addEventListener("click", function () {

    // Start music
    loveMusic.play().catch(function () {
        console.log("Music could not start.");
    });

    // Hide buttons
    document.querySelector(".buttons").style.display = "none";

    // Show first message
    answer.innerHTML = "YAYYYY! ❤️🥰 You just made my day! 💕";

    // Create lots of hearts
    createHearts(40);

    // Wait a little, then show final message
    setTimeout(function () {

        answer.style.display = "none";

        loveMessage.style.display = "block";

        card.classList.add("romantic-mode");

        createHearts(70);

    }, 2500);
});


// 😈 NO BUTTON

noBtn.addEventListener("mouseover", moveNoButton);

noBtn.addEventListener("click", function () {
    moveNoButton();

    answer.innerHTML = "Hehe... nice try! 🙈❤️";
});

function moveNoButton() {

    const maxX = 250;
    const maxY = 150;

    const x = Math.random() * maxX * 2 - maxX;
    const y = Math.random() * maxY * 2 - maxY;

    noBtn.style.transform = `translate(${x}px, ${y}px)`;
}


// ❤️ FLOATING HEARTS

function createHearts(number) {

    for (let i = 0; i < number; i++) {

        const heart = document.createElement("div");

        heart.classList.add("heart");

        const hearts = ["❤️", "💕", "💖", "💗", "💓"];

        heart.innerHTML =
            hearts[Math.floor(Math.random() * hearts.length)];

        heart.style.left = Math.random() * 100 + "%";

        heart.style.animationDuration =
            (3 + Math.random() * 4) + "s";

        heart.style.fontSize =
            (15 + Math.random() * 30) + "px";

        document.body.appendChild(heart);

        setTimeout(function () {
            heart.remove();
        }, 7000);
    }
}


// 💕 CONTINUOUS HEARTS

setInterval(function () {

    const heart = document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = "💕";

    heart.style.left = Math.random() * 100 + "%";

    heart.style.animationDuration =
        (4 + Math.random() * 3) + "s";

    document.body.appendChild(heart);

    setTimeout(function () {
        heart.remove();
    }, 7000);

}, 700);