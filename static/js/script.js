document.addEventListener("DOMContentLoaded", function () {

    console.log("Story animation loaded");

    const el = document.getElementById("scrollText");

    if (!el) return;

    // Split text into words
    const words = el.textContent.trim().split(/\s+/);

    el.innerHTML = words
        .map(word => `<span class="word">${word}</span>`)
        .join(" ");

    const wordElements = el.querySelectorAll(".word");

    let ticking = false;

    function revealText() {

        const rect = el.getBoundingClientRect();

        const viewportHeight = window.innerHeight;

        // Calculate progress
        let progress =
            1 - (rect.bottom / (viewportHeight + rect.height));

        // Clamp between 0 and 1
        progress = Math.max(0, Math.min(progress, 1));

        // Number of words to reveal
        const revealCount = Math.floor(progress * wordElements.length * 1.4);

        wordElements.forEach((word, index) => {

            if (index < revealCount) {
                word.classList.add("lit");
            } else {
                word.classList.remove("lit");
            }

        });

        ticking = false;
    }

    function onScroll() {

        if (!ticking) {

            requestAnimationFrame(revealText);

            ticking = true;

        }

    }

    window.addEventListener("scroll", onScroll);

    window.addEventListener("resize", revealText);

    revealText();

});



