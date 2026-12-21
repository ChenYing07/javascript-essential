# DOM manipulation challenge: my answers

## 1. After Part 1, what does the Console show for the elements that you logged? What does the Elements panel show inside `<div id="container">`?



Console log:

    <h1 id="heading">DOM Manipulation Challenge</h1>

    <p id="description">Use JavaScript to modify this webpage</p>

    <div id="box" class="is-blue">Box</div>

    <button type="button">Click Me</button>

    <div id="container"> ... </div>
      
    <p id="removable-note">Remove this note with JavaScript.</p>   

Element panel in < div id="container>:

        "<div id="box" class="is-blue">Box</div>"
        
      "<button type="button">Click Me</button></div>"


## 2. What was the output of the seven calls in "Extra rules"? What does the page show after them?

console.log(addButton("Save")); output: 2

console.log(addButton("")); output: 2

console.log(addButton("Cancel")); output: 3

console.log(removeById("box")); output: true

console.log(removeById("box")); output: false

console.log(removeById("removable-note")); output: false

console.log(removeById("heading")); output: true

Only description, "Click Me" button, "Save" button and "Cancel" button remains.

## 3. A classmate wants to turn the box blue. The CSS has the rule `#box.is-blue { background: blue; }`. The box stays red, and the Console shows no error. Why? What do they change?

```js
const box = document.querySelector("#box");
box.classList.add(".is-blue");
```

There is a "." infront of is-blue which makes it into an error. remove the ".".

## 4. A classmate wants to remove the note `<p id="removable-note">`. What happens when this code runs? Why? What do they change?

```js
const notes = document.querySelectorAll("#removable-note");
notes.remove();
```
It does not remove the note when this code runs. It couldn't remove because its using querySelectorAll. querySelectorAll return a node list and .remove() does not work on node list. They should change querySelectorAll to querySelector.


## 5. A classmate writes this code to change the heading `<h1 id="heading">`. What does the Console show? Why? What do they change?

```js
const heading = document.querySelector("heading");
heading.textContent = "DOM Manipulation Challenge";
```
The Console show "Uncaught TypeError: Cannot set properties of null (setting 'textContent')". There's no "#" infront of the "heading" which turns it into a tag selector instead of ID selector. put "#" infront of the "heading".
