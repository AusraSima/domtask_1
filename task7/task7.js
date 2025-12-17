// When the mouse enters the box (mouseover), change its background color (e.g. yellow).
// When the mouse leaves the box (mouseout), remove the background color (return to original).

const box = document.querySelector("#box");

const highlightBox = () => {
    box.style.backgroundColor = "yellow";
};

const removeHighlight = () => {
    box.style.backgroundColor = "";
};

box.addEventListener("mouseover", highlightBox);
box.addEventListener("mouseout", removeHighlight);


const div = document.getElementById("box");
div.addEventListener("mouseover", highlightBox);
