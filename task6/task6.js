// When the button is clicked:

// If the paragraph is visible, hide it (e.g. display: none) and change button text to "Show".
// If it is hidden, show it and change button text back to "Hide".

const hideParagraph = () => {
    const paragraph = document.querySelector("#secret-text");
    paragraph.style.display = "none";

    button.innerHTML = "Show";

    element.classList.toggle("display");

}

const button = document.getElementById("toggle-text-btn");
button.addEventListener("click", hideParagraph);
