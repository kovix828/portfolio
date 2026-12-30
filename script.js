const text = "Software Developer";
const heading = document.querySelector("#home h2");

let index = 0;

function typeWriter() {
    if (index < text.length) {
        heading.textContent += text.charAt(index);
        index++;
        setTimeout(typeWriter, 100);
    }
}

heading.textContent = "";
typeWriter();

console.log("Kovix Portfolio Loaded!");