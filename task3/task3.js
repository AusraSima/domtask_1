// When the button is clicked, toggle the class "dark" on the #page <div> using classList.toggle.

const changeColor = () => {
    const element = document.querySelector("#page");
    element.classList.toggle("dark");
}

const myButton = document.querySelector("#toggle-theme-btn");
myButton.addEventListener("click", changeColor);

