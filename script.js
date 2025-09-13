const progress = document.getElementById("progress");
const startBtn = document.getElementById("start");

startBtn.addEventListener("click", () => {
  let width = 0;

  function animate() {
    if (width < 100) {
      width++;
      progress.style.width = width + "%";
      requestAnimationFrame(animate); // smooth JS animation
    }
  }

  animate();
});
