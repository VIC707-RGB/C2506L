const input = document.getElementById("name");
const sayHi = document.getElementById("hello");
const section = document.getElementById("section");
sayHi.addEventListener("click", ()  => {
    const na = input.value;
    section.innerHTML = "Hello " + na;
});