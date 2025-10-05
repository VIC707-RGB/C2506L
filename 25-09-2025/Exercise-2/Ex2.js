const re = document.getElementById("red");
const gr = document.getElementById("green");
const ye = document.getElementById("yellow");

const section = document.getElementById("section");

re.addEventListener("click", () => {
    section.style.backgroundColor = "red";
});
gr.addEventListener("click", () => {
    section.style.backgroundColor = "green";
});
ye.addEventListener("click", () => {
    section.style.backgroundColor = "yellow";
});