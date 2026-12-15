document.addEventListener("DOMContentLoaded", () => {
  const cover = document.getElementById("song-cover");
  const audio = document.getElementById("pack-flip");
  const status = document.getElementById("audio-status");

  if (!cover || !audio) return;

  cover.addEventListener("click", () => {
    if (audio.paused) {
      audio.play().catch((error) => {
        console.error("Unable to play Pack Flip:", error);
        if (status) {
          status.textContent = `Couldn't play Pack Flip: ${error.message}`;
          status.hidden = false;
        }
      });
    } else {
      audio.pause();
    }
  });

  audio.addEventListener("play", () => {
    cover.classList.add("is-playing");
    cover.setAttribute("aria-label", "Pause Pack Flip");
    if (status) {
      status.textContent = "";
      status.hidden = true;
    }
  });

  audio.addEventListener("pause", () => {
    cover.classList.remove("is-playing");
    cover.setAttribute("aria-label", "Play Pack Flip");
  });

  audio.addEventListener("ended", () => {
    audio.currentTime = 0;
  });

  audio.addEventListener("error", () => {
    console.error("Pack Flip audio failed to load:", audio.error);
    if (status) {
      status.textContent = "Couldn't load Pack Flip. Check that pack-flip.wav is available.";
      status.hidden = false;
    }
  });
});
