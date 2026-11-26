# HACKATHON CODING HANDBOOK
### HTML • CSS • JavaScript • DOM • Browser APIs
**Team:** IGNITE / Hackathon Team  
**Team Lead:** Gayatri Srivastava  
**Members:** Govind, Abhijit, Akash  
**Preparation deadline:** 3 December  
**Purpose:** Understand, build, debug and explain AI-assisted web applications.

---

# PART 1 — HOW A WEBSITE ACTUALLY WORKS

Before learning individual functions, understand the connection between the technologies.

| Technology | Responsibility | Simple analogy |
|---|---|---|
| HTML | Structure and content | Skeleton |
| CSS | Appearance and layout | Clothes |
| JavaScript | Logic and behaviour | Brain |
| DOM | Allows JS to access and change HTML | Connection between brain and skeleton |
| Browser APIs | Give access to browser capabilities | Tools available to the application |

### Example

Suppose you build a student attendance application.

1. HTML creates the attendance button.
2. CSS makes the button look attractive.
3. JavaScript decides what happens when it is clicked.
4. DOM changes the attendance information displayed on the page.
5. LocalStorage or a backend can save the information.

**Remember:** JavaScript is the programming language. DOM is an interface that JavaScript uses to interact with the webpage.

---

# PART 2 — HTML: EVERYTHING YOU MUST UNDERSTAND

## 1. Basic structure

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Application</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <h1>Welcome</h1>
    <script src="script.js" defer></script>
</body>
</html>
```

Understand:

- `DOCTYPE`: tells the browser to use modern HTML standards mode.
- `html`: root element.
- `head`: metadata and resource links.
- `body`: visible page content.
- `meta charset`: character encoding.
- `viewport`: helps responsive layouts work correctly.
- `link`: connects external CSS.
- `script`: connects JavaScript.
- `defer`: downloads the script while HTML is parsed and executes it after parsing.

## 2. Important HTML elements

| Element | Purpose |
|---|---|
| `div` | General-purpose container |
| `section` | Groups related content |
| `header` | Introductory content |
| `nav` | Navigation links |
| `main` | Main page content |
| `footer` | Footer information |
| `form` | User input form |
| `input` | Accepts user input |
| `label` | Describes an input |
| `button` | Clickable action |
| `select` | Dropdown |
| `option` | Dropdown option |
| `textarea` | Multi-line input |
| `article` | Independent content |
| `img` | Displays an image |
| `a` | Creates a hyperlink |

## 3. HTML attributes

Attributes provide additional information to elements.

```html
<input type="email" id="email" required>
<button id="submitBtn" class="primary">Submit</button>
```

Know these:

- `id`: unique identifier.
- `class`: reusable grouping identifier.
- `type`: specifies input or button type.
- `name`: identifies submitted form data.
- `value`: input's current or initial value, depending on context.
- `placeholder`: temporary input hint.
- `required`: makes a form field mandatory.
- `disabled`: disables interaction.
- `href`: link destination.
- `src`: resource location.
- `alt`: alternative image text.
- `data-*`: custom data attributes.

## 4. Important HTML concepts

Learn:
- Semantic HTML.
- Forms and form validation.
- Radio buttons and checkboxes.
- Dropdowns.
- Tables.
- Nested elements.
- IDs versus classes.
- Accessibility basics.
- `data-*` attributes.

---

# PART 3 — CSS: HOW PROFESSIONAL INTERFACES ARE BUILT

## 1. CSS syntax

```css
selector {
    property: value;
}
```

Example:

```css
.card {
    background-color: white;
    padding: 20px;
    border-radius: 12px;
}
```

Understand:
- Selector: which element is selected.
- Property: what you want to change.
- Value: how you want to change it.

## 2. Selectors you must know

| Selector | Meaning |
|---|---|
| `*` | All elements |
| `p` | All paragraph elements |
| `.card` | Elements with class card |
| `#header` | Element with ID header |
| `div p` | Paragraphs inside divs |
| `div > p` | Direct child paragraphs |
| `button:hover` | Button when hovered |
| `input:focus` | Input when focused |
| `:root` | Root element |
| `[type="email"]` | Elements with matching attribute |

## 3. Box model

Every element has:

- Content
- Padding
- Border
- Margin

```css
* {
    box-sizing: border-box;
}
```

Understand why `border-box` makes sizing more predictable.

## 4. Layout systems

### Flexbox

Used for arranging items in one dimension.

Important properties:

```css
display: flex;
flex-direction: row;
justify-content: center;
align-items: center;
gap: 20px;
flex-wrap: wrap;
```

Understand:
- Main axis.
- Cross axis.
- `justify-content`.
- `align-items`.
- `align-self`.
- `flex-grow`.
- `flex-shrink`.
- `flex-basis`.

### CSS Grid

Used for two-dimensional layouts.

```css
.container {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
}
```

Learn:
- `grid-template-columns`
- `grid-template-rows`
- `fr`
- `repeat()`
- `minmax()`
- `grid-column`
- `grid-row`

## 5. Positioning

```css
position: static;
position: relative;
position: absolute;
position: fixed;
position: sticky;
```

Understand how an absolutely positioned element relates to its containing block.

## 6. Responsive design

```css
@media (max-width: 768px) {
    .container {
        grid-template-columns: 1fr;
    }
}
```

Learn:
- Media queries.
- Mobile-first design.
- Percentage widths.
- `rem`, `em`, `vw`, `vh`.
- `min()`, `max()`, `clamp()`.
- Responsive images.
- Overflow handling.

## 7. More CSS concepts

- Transitions.
- Transformations.
- Keyframe animations.
- Pseudo-elements (`::before`, `::after`).
- Pseudo-classes.
- CSS variables.
- Gradients.
- Shadows.
- Z-index and stacking contexts.
- CSS specificity and inheritance.

### CSS variables

```css
:root {
    --primary: #183b59;
    --secondary: #398bce;
    --radius: 12px;
}

button {
    background: var(--primary);
    border-radius: var(--radius);
}
```

Know why variables make changing a theme easier.

---

# PART 4 — JAVASCRIPT: THE LOGIC OF YOUR APPLICATION

## 1. Variables

```javascript
let name = "Gayatri";
const age = 18;
var oldVariable = "Example";
```

Know:
- `let`
- `const`
- `var`
- Scope.
- Reassignment.
- Hoisting.
- Temporal Dead Zone.

Prefer `const` by default and `let` when reassignment is required.

## 2. Data types

Primitive:
- String
- Number
- Boolean
- Undefined
- Null
- BigInt
- Symbol

Non-primitive:
- Object
- Array
- Function

Understand the difference between primitive and reference values.

## 3. Operators

```javascript
+  -  *  /  %
** 
==  ===  !=  !==
>  <  >=  <=
&&  ||  !
?? 
? :
```

Know:
- Arithmetic.
- Comparison.
- Logical.
- Assignment.
- Ternary.
- Nullish coalescing.
- Optional chaining (`?.`).

Especially understand `==` versus `===`.

## 4. Conditions

```javascript
if (age >= 18) {
    console.log("Eligible");
} else {
    console.log("Not eligible");
}
```

Learn:
- if
- else
- else if
- switch
- Ternary operator.

## 5. Loops

```javascript
for (let i = 0; i < 5; i++) {
    console.log(i);
}
```

Learn:
- for
- while
- for...of
- for...in
- break
- continue

Understand when each loop is useful.

## 6. Functions

### Normal function

```javascript
function add(a, b) {
    return a + b;
}
```

### Function expression

```javascript
const add = function(a, b) {
    return a + b;
};
```

### Arrow function

```javascript
const add = (a, b) => {
    return a + b;
};
```

### Short arrow function

```javascript
const add = (a, b) => a + b;
```

Understand:
- Parameters.
- Arguments.
- Return.
- Function invocation.
- Callback functions.
- Higher-order functions.
- Default parameters.
- Anonymous functions.
- Arrow functions versus normal functions.
- Scope and closures.

## 7. Arrays

```javascript
const students = ["A", "B", "C"];
```

Must know:

| Method | Purpose |
|---|---|
| `push()` | Adds at the end |
| `pop()` | Removes from the end |
| `shift()` | Removes from the beginning |
| `unshift()` | Adds at the beginning |
| `map()` | Creates a transformed array |
| `filter()` | Selects matching elements |
| `find()` | Finds the first matching element |
| `forEach()` | Runs a callback for each item |
| `reduce()` | Combines items into one result |
| `includes()` | Checks whether a value exists |
| `some()` | Checks whether at least one item matches |
| `every()` | Checks whether all items match |
| `slice()` | Returns a selected portion |
| `splice()` | Changes the original array |

Important distinction: `map()` returns a new array; `forEach()` does not return a transformed array.

## 8. Objects

```javascript
const student = {
    name: "Gayatri",
    branch: "Computer Science",
    year: 1
};

console.log(student.name);
console.log(student["branch"]);
```

Learn:
- Properties.
- Methods.
- Dot notation.
- Bracket notation.
- Object destructuring.
- Spread operator.
- Rest operator.
- Object.keys().
- Object.values().
- Object.entries().
- Optional chaining.

## 9. Destructuring

```javascript
const student = {
    name: "Gayatri",
    age: 18
};

const { name, age } = student;
```

It extracts properties into variables.

## 10. Spread operator

```javascript
const oldArray = [1, 2, 3];
const newArray = [...oldArray, 4];
```

It expands iterable values into another array or object.

## 11. Template literals

```javascript
const name = "Gayatri";

console.log(`Hello ${name}`);
```

Use backticks to insert expressions into strings.

---

# PART 5 — DOM: THE MOST IMPORTANT PART FOR YOUR HACKATHON

DOM means Document Object Model.

The browser converts HTML into a tree-like representation. JavaScript can access and modify that representation.

## 1. Selecting elements

```javascript
document.getElementById("title");

document.querySelector(".card");

document.querySelectorAll(".card");

document.getElementsByClassName("card");

document.getElementsByTagName("p");
```

Know the differences between these methods.

## 2. Changing content

```javascript
element.innerHTML = "<b>Hello</b>";

element.textContent = "Hello";

element.innerText = "Hello";
```

Understand:
- `innerHTML` parses HTML.
- `textContent` accesses text content.
- `innerText` reflects rendered text.

Security note: avoid putting untrusted user input directly into `innerHTML`. Prefer `textContent` when inserting plain text.

## 3. Changing styles

```javascript
element.style.backgroundColor = "red";
element.style.color = "white";
```

## 4. Working with classes

```javascript
element.classList.add("active");

element.classList.remove("active");

element.classList.toggle("active");

element.classList.contains("active");
```

## 5. Working with attributes

```javascript
element.setAttribute("disabled", "");

element.getAttribute("href");

element.removeAttribute("disabled");

element.hasAttribute("disabled");
```

## 6. Creating elements

```javascript
const newCard = document.createElement("div");

newCard.textContent = "New Card";

document.body.appendChild(newCard);
```

Understand:
- `createElement()`
- `append()`
- `appendChild()`
- `prepend()`
- `remove()`
- `replaceWith()`
- `cloneNode()`

## 7. Event listeners

```javascript
const button = document.querySelector("#submit");

button.addEventListener("click", function() {
    console.log("Button clicked");
});
```

Know:
- click
- input
- change
- submit
- keydown
- keyup
- mouseover
- mouseout
- focus
- blur

## 8. The event object

```javascript
button.addEventListener("click", function(event) {
    console.log(event.target);
});
```

Understand:
- `event`
- `event.target`
- `event.currentTarget`
- `event.preventDefault()`
- `event.stopPropagation()`

## 9. Event bubbling and delegation

Event bubbling means an event can propagate from the target element up through its ancestors.

Event delegation uses a parent element's event listener to handle events from its children.

```javascript
document.querySelector(".list").addEventListener("click", function(event) {

    if (event.target.matches(".delete")) {
        event.target.closest(".item").remove();
    }

});
```

This is especially useful when elements are dynamically created.

## 10. Forms

```javascript
const form = document.querySelector("#myForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.querySelector("#name").value;

    console.log(name);

});
```

Know:
- `.value`
- `.checked`
- `.disabled`
- `.focus()`
- `.reset()`
- `FormData`
- Form validation.

---

# PART 6 — ADVANCED JAVASCRIPT THAT AI MAY USE

You do not need to master everything, but you should understand these concepts well enough to explain and debug them.

## 1. JSON

JSON is a common format for storing and exchanging data.

```javascript
const student = {
    name: "Gayatri",
    age: 18
};

const jsonData = JSON.stringify(student);

const originalData = JSON.parse(jsonData);
```

- `JSON.stringify()` converts JavaScript data into a JSON string.
- `JSON.parse()` converts a JSON string into JavaScript data.

## 2. LocalStorage

Stores data in the browser so it can remain available after a page reload.

```javascript
localStorage.setItem("name", "Gayatri");

const name = localStorage.getItem("name");

localStorage.removeItem("name");

localStorage.clear();
```

For objects:

```javascript
const student = {
    name: "Gayatri",
    age: 18
};

localStorage.setItem("student", JSON.stringify(student));

const savedStudent = JSON.parse(
    localStorage.getItem("student")
);
```

Important: LocalStorage stores strings, not JavaScript objects directly. It is not a substitute for secure backend storage.

## 3. Fetch API

Used to request data from an external server or API.

```javascript
fetch("https://example.com/data")
    .then(response => {
        if (!response.ok) {
            throw new Error("Request failed");
        }

        return response.json();
    })
    .then(data => {
        console.log(data);
    })
    .catch(error => {
        console.error(error);
    });
```

Understand:
- HTTP requests.
- Response.
- Status codes.
- JSON responses.
- Promises.
- Error handling.

## 4. Promises

A Promise represents the eventual result of an asynchronous operation.

Its states:
- Pending.
- Fulfilled.
- Rejected.

Learn:
- `.then()`
- `.catch()`
- `.finally()`

## 5. Async and Await

An alternative syntax for working with Promises.

```javascript
async function getData() {

    try {
        const response = await fetch("https://example.com/data");

        if (!response.ok) {
            throw new Error("Failed to fetch data");
        }

        const data = await response.json();

        console.log(data);

    } catch (error) {
        console.error(error);
    }

}
```

Understand:
- `async`
- `await`
- `try`
- `catch`
- `finally`
- Why asynchronous operations are needed.

## 6. Modules

Modules allow you to separate JavaScript code into different files.

In `math.js`:

```javascript
export function add(a, b) {
    return a + b;
}
```

In `script.js`:

```javascript
import { add } from "./math.js";

console.log(add(5, 3));
```

HTML:

```html
<script type="module" src="script.js"></script>
```

Understand named exports, default exports and imports.

## 7. Error handling

```javascript
try {
    // Code that might fail
} catch (error) {
    console.log(error.message);
} finally {
    // Runs whether an error occurred or not
}
```

Also learn how to use browser Developer Tools:
- Console.
- Elements.
- Network.
- Sources.
- Application/Storage.

---

# PART 7 — HOW A REAL APPLICATION IS STRUCTURED

A website should not be one enormous JavaScript file.

Example project structure:

```text
project/
│
├── index.html
├── css/
│   └── style.css
│
├── js/
│   ├── script.js
│   ├── api.js
│   ├── storage.js
│   └── validation.js
│
└── assets/
    ├── images/
    └── icons/
```

Understand:

- Why files are separated.
- How CSS and JS files are connected.
- How imports and exports work.
- How functions communicate.
- How data moves between components.
- How to avoid duplicate code.
- How to debug across multiple files.

---

# PART 8 — EXTRA CONCEPTS TO RECOGNIZE IN AI-GENERATED CODE

| Concept | What you need to understand |
|---|---|
| `setTimeout()` | Runs a callback after a delay |
| `setInterval()` | Repeats a callback at intervals |
| `clearInterval()` | Stops an interval |
| `Date()` | Works with dates and times |
| `Math.random()` | Generates a random number |
| `Math.floor()` | Rounds down |
| `Array.isArray()` | Checks whether a value is an array |
| `typeof` | Checks a value's type |
| `instanceof` | Checks prototype-based instance relationships |
| `Object.keys()` | Gets object property names |
| `Object.entries()` | Gets key-value pairs |
| `window` | Represents the browser window |
| `document` | Represents the webpage document |
| `navigator` | Provides browser/device-related information |
| `location` | Provides information about the current URL |
| `URLSearchParams` | Reads and creates URL query parameters |
| `AbortController` | Can cancel supported asynchronous requests |

Also recognize:
- Regular expressions.
- Closures.
- Higher-order functions.
- Event loop.
- Call stack.
- Debouncing and throttling.
- Browser rendering.
- Accessibility.
- Basic security practices.

---

# PART 9 — DEBUGGING: HOW TO UNDERSTAND WHAT WENT WRONG

Learn these common errors:

| Error | Meaning |
|---|---|
| `ReferenceError` | Variable/function reference is unavailable |
| `TypeError` | Operation is invalid for that value |
| `SyntaxError` | Code syntax is invalid |
| `Cannot read properties of null` | An element or value is null |
| `is not a function` | The value being called is not callable |
| `404` | Requested resource was not found |
| `Failed to fetch` | Request failed or could not complete |

Debugging procedure:

1. Open browser Developer Tools.
2. Check Console.
3. Read the first relevant error.
4. Identify the file and line number.
5. Inspect the variable values.
6. Check whether the DOM element exists.
7. Check Network for failed requests.
8. Fix the root cause.
9. Test the feature again.

---

# PART 10 — YOUR AI CODE-UNDERSTANDING PROMPT

Whenever AI generates code, use this prompt:

"Act as my programming instructor. I am a beginner learning HTML, CSS, JavaScript and DOM.

Explain the following code in a way that I can understand and explain to a hackathon judge.

For every important section:

1. Explain what it does.
2. Explain why it is needed.
3. Explain the syntax.
4. Explain every unfamiliar keyword, method and property.
5. Explain the function's parameters and return value.
6. Explain how it interacts with other files.
7. Explain the execution flow step by step.
8. Explain what happens if the code is removed or changed.
9. Show a simple example.
10. Identify possible errors and edge cases.
11. Tell me whether this is a standard JavaScript feature, a browser API or an external library.

Do not skip unfamiliar concepts. Do not simply paraphrase the code. Help me understand the actual programming logic."

---

# FINAL GOAL

By the hackathon, every team member should be able to:

- Read AI-generated HTML, CSS and JavaScript.
- Understand unfamiliar functions and methods.
- Explain how the application's main features work.
- Trace the flow of data.
- Debug common errors.
- Make small modifications independently.
- Explain the use of AI honestly.
- Demonstrate the project confidently.

**Our rule: Never submit code that nobody on the team can explain.**
