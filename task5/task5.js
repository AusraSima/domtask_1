// When the button is clicked, change:

// the image src attribute to "img2.jpg",
// the alt attribute to "Second image".

const changeImage = () => {
    const myImage = document.querySelector("#preview");
    myImage.setAttribute("src", "./images/happydog.jfif");
    myImage.setAttribute("alt", "Second image");
}

const button = document.getElementById("change-img-btn");
button.addEventListener("click", changeImage);



