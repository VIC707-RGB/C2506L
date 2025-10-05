const title = document.getElementById("title");
const ap = document.getElementById("appear");
const hi = document.getElementById("hidden");
ap.addEventListener("click", () => {
  title.style.display = "block";
});
hi.addEventListener("click", () => {
  title.style.display = "none";
});
