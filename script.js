const yesBtn = document.getElementById("yes");
const noBtn = document.getElementById("no");
const birthdayPage = document.getElementById("birthdayPage");
const container = document.querySelector(".container");
const music = document.getElementById("bgMusic");

noBtn.addEventListener("mouseover", () => {
  const x = Math.random() * window.innerWidth * 0.6;
  const y = Math.random() * window.innerHeight * 0.6;
  noBtn.style.position = "absolute";
  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;
});

yesBtn.addEventListener("click", () => {
  container.style.display = "none";
  birthdayPage.style.display = "block";
  music.play();

  startConfetti();
});

function startConfetti() {
  const duration = 7 * 1000;
  const end = Date.now() + duration;
  (function frame() {
    confetti({
      particleCount: 5,
      angle: 60,
      spread: 55,
      origin: { x: 0 },
    });
    confetti({
      particleCount: 5,
      angle: 120,
      spread: 55,
      origin: { x: 1 },
    });
    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  })();
}

