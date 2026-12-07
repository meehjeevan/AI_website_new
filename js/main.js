/* Nepal Yoga — Main bootstrap */

document.addEventListener("DOMContentLoaded", async () => {
  document.getElementById("yr").textContent = new Date().getFullYear();

  NY.nav();
  NY.slider();
  NY.booking();
  NY.gallery();

  try {
    await NY.retreats();
  } catch (e) {
    console.error("Data load failed (serve via HTTP, not file://)", e);
  }

  NY.animations();
});
