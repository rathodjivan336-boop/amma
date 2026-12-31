
function showSurprise() {

    const surprise = document.getElementById("surprise");

    if (surprise.classList.contains("hidden")) {

        surprise.classList.remove("hidden");

        createHearts();

    } else {

        surprise.classList.add("hidden");

    }
}

function createHearts() {

    for (let i = 0; i < 25; i++) {

        const heart = document.createElement("div");

        heart.innerHTML = "❤️";

        heart.style.position = "fixed";
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.top = "-30px";
        heart.style.fontSize = "25px";
        heart.style.zIndex = "9999";
        heart.style.pointerEvents = "none";

        document.body.appendChild(heart);

        heart.animate(
            [
                { transform: "translateY(0)", opacity: 1 },
                { transform: "translateY(110vh)", opacity: 0 }
            ],
            {
                duration: 3000 + Math.random() * 2000,
                easing: "ease-in"
            }
        );

        setTimeout(() => {
            heart.remove();
        }, 5500);
    }
}
