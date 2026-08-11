let firstName = "Tohimina";
let lastName = "Chy";
let fullName = "";
let greeting = "";

fullName = firstName + " " + lastName;
show = "Hello, " + fullName + "!";

const showDisplay = document.querySelector('#display');
const firstNameInput = document.querySelector('#firstNameInput');
const lastNameInput = document.querySelector('#lastNameInput');

showDisplay.textContent = show;

function addName() {
  const newFirstName = firstNameInput.value;
  const newLastName = lastNameInput.value;

  firstName = newFirstName;
  lastName = newLastName;
  fullName = newFirstName + " " + newLastName;
  show = "Hello, " + fullName + "!";
  
  showDisplay.textContent = show;
}