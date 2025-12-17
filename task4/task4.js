// When the button is clicked:
// 1.Read the value from the input.
// 2.Create a new <li> element.
// 3.Set its text to the input value.
// 4.Append it to the #items list.
// 5.Clear the input afterwards.


const addItem = () => {
    const myInput = document.querySelector("#item-input");
    const text = myInput.value;
    const liElement = document.createElement("li");
    liElement.textContent = text;
    const myList = document.querySelector("#items");
    myList.appendChild(liElement);

    myInput.value = "";
};

const myButton = document.querySelector("#add-item-btn");
myButton.addEventListener("click", addItem);




