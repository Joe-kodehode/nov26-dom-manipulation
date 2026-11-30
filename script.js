// DOM Manipulation

// Section 1 - What is the DOM?

// The DOM (Document Object Model) is how JavaScript interacts with HTML on a webpage.
// It turns your HTML into a structure of Objects you can access and change using JS.

// Section 2 - Targeting existing HTML elements in JavaScript

const button = document.getElementById("my-button"); // target element with id "my-button"
const heading = document.querySelector("h1"); // target first h1 on the page
const items = document.querySelectorAll(".list-item"); // target all elements with "list-item" class
console.log(button);
console.log(heading);
console.log(items);

// Section 3 - Changing text or HTML content using JavaScript

// textContent sets or gets the plain text inside an element (can't include HTML tags)
heading.textContent = "Welcome to the DOM lesson!";

// innerHTML sets or gets the HTML inside an element (can include HTML tags)
heading.innerHTML = "<span style='color: red'> DOM Manipulation </span>";

// ⚠️ Security Warning:
// Be careful when using innerHTML with content that comes from the user or an external source.
// As a general rule, always use textContent where possible.
// It can create a security risk called XSS (Cross-Site Scripting).
// Always use textContent if you're not intentionally adding HTML tags.

// Section 4 - Changing styles using JS

heading.style.fontSize = "36px";
heading.style.textTransform = "uppercase";
heading.style.color = "blue";

// Section 5 - Creating and Adding Elements using JS.

// 3 step process.
// 1. create the element         bake the cake
// 2. give it some flavor        icing on top
// 3. place it on the page       take it out of the kitchen

// 1. create a new p element
const newParagraph = document.createElement("p");
const newParagraph2 = document.createElement("p");

// 2. Give it some flavor (textContent, class)
newParagraph.textContent = "I'm a brand new paragraph made using JS!";
newParagraph.classList.add("blue-paragraph");
newParagraph2.textContent = "I'm a brand new paragraph made using JS!";
newParagraph2.classList.add("blue-paragraph");

// 3. Place it on the page
document.body.append(newParagraph, newParagraph2);

// 📌 append vs appendChild:
// - appendChild() only accepts **DOM nodes** (elements)
// - append() can accept **DOM nodes OR text**, and also multiple things at once

// Create an img element using JS

// 1. create the img tag
const image = document.createElement("img");

// 2. add attributes and class
image.setAttribute("src", "./images/cat.jpg");
image.alt = "The coolest cat you've ever seen with his shades";
image.classList.add("cat-image");

// 3. append to our document
document.body.append(image);

// Placing at the top instead of the bottom using prepend
const firstParagraph = document.createElement("p");
firstParagraph.textContent = "I was added to the top!";
document.body.prepend(firstParagraph);

// Insert an element in the middle using insertBefore
const midParagraph = document.createElement("p");
midParagraph.textContent = "I'm in the middle";
document.body.insertBefore(midParagraph, button);

// 📌 Summary of placement methods:
// append() → adds to the end
// prepend() → adds to the beginning
// insertBefore(newNode, referenceNode) → inserts before a specific node

// 🧠 What is a DOM node?
// A DOM node is any single part of the document tree:
// - An element (like <p> or <div>)
// - A text node (plain text)
// - A comment node (<!-- like this -->)
// Most of the time, when you're working with elements, you're using element nodes.

// Target existing ul
const unorderedList = document.querySelector("#my-list");

// Add a new list item to an existing list.
//1. Create our new li
const newLi = document.createElement("li");

// 2. add textContent, class
newLi.textContent = "Item 3";
newLi.classList.add("list-item");

// 3. append the new li to the bottom of the ul
unorderedList.append(newLi);

// Section 6 - Removing Elements

const firstListItem = document.querySelector("li");
unorderedList.removeChild(firstListItem);
// firstListItem.remove()

// Section 7 - Parent and Child relationships
console.log(unorderedList.parentElement);
console.log(unorderedList.children);
console.log(unorderedList.firstElementChild);
console.log(unorderedList.lastElementChild);

// Section 8 - classList Methods
const box = document.querySelector(".box");

// Add a class
box.classList.add("styled-div");
box.classList.add("green-bg");

// remove a class
box.classList.remove("green-bg");

// toggle a class (add if it's not there, remove if it is there)
box.classList.toggle("green-bg");
box.classList.toggle("green-bg");
box.classList.toggle("green-bg");

console.log(box.classList.contains("green-bg")); // returns true or false depending on if the class is currently active

// Section 9 - Creating a brand new list using DOM manipulation and Loops

// GOAL: create a ul with li's inside, each li contains a different movie.

const favoriteMovies = [
  "The Matrix",
  "Wall-E",
  "Epic",
  "Hunt for Red October",
  "Empire Strikes Back",
  "Brokeback Mountain",
  "Redline",
  "Terminator 2",
  "Shawshank Redemption",
];

// Create ul to hold movie li's

// 1. create ul
const movieList = document.createElement("ul");

// 2. add spice (add the li's to the ul)

// create a loop to loop over favoriteMovies array.

for (let movie of favoriteMovies) {
  // create li
  const movieItem = document.createElement("li");
  // spice li
  movieItem.textContent = movie;
  // append li
  movieList.append(movieItem);
}

// 3. append to page
document.body.append(movieList);
