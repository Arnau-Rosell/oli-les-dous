// El vídeo es reprodueix una vegada quan entra a la pantalla i s'atura al final.
const video = document.getElementById("vall");
const boto = document.getElementById("vall-boto");
const quiet = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function text() {
  if (!video.paused && !video.ended) return "Atura";
  return video.ended ? "Torna-hi" : "Reprodueix";
}
for (const canvi of ["play", "pause", "ended"]) {
  video.addEventListener(canvi, () => { boto.textContent = text(); });
}
boto.addEventListener("click", () => {
  if (video.paused || video.ended) video.play();
  else video.pause();
});
if (!quiet && "IntersectionObserver" in window) {
  const mira = new IntersectionObserver((entrades) => {
    if (!entrades[0].isIntersecting) return;
    mira.disconnect();
    video.play().catch(() => {});
  }, { threshold: 0.4 });
  mira.observe(video);
}
