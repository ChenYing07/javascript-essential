// Inspect index.html, then write the selections and DOM changes from README.md.
// Use the browser checkpoints to verify your work as you g
const head = document.querySelector("#heading");
head.textContent = "DOM Manipulation Challenge";
console.log(head);

const desc = document.querySelector("#description");
desc.textContent = "Use JavaScript to modify this webpage";
console.log(desc);

const box = document.querySelector("#box");
box.classList.add("is-blue");
console.log(box);

const button = document.createElement("button");
console.log(button);

button.textContent = "Click Me";
button.setAttribute("type", "button");

const containerBtn = document.querySelector("#container");
containerBtn.append(button);
console.log(containerBtn);

const note = document.querySelector("#removable-note");
note.remove();

console.log(note);

function addButton(label) {
  const container = document.querySelector("#container");
  if (label === ""){
    
   }else {
    const button = document.createElement("button");
    button.textContent = label;
    button.setAttribute("type", "button");
    container.append(button);
  }

  return container.querySelectorAll("button").length;
}

function removeById(id) {
  const element = document.querySelector("#" + id);

  if (element === null) {
    return false;
  }

  element.remove();
  return true;
}

console.log(addButton("Save"));
console.log(addButton(""));
console.log(addButton("Cancel"));
console.log(removeById("box"));
console.log(removeById("box"));
console.log(removeById("removable-note"));
console.log(removeById("heading"));