# DAY 2 — JavaScript: Data, Browser Storage & Events

## 1. JSON (JavaScript Object Notation)

### What is JSON?

JSON stands for JavaScript Object Notation.

It is a lightweight format used to store and exchange data between different applications.

Imagine you are building a college application. You need to store student information:

```javascript
const student = {
    name: "Rahul",
    age: 19,
    course: "B.Tech",
    attendance: 85
};
```

This is a JavaScript object.

JSON represents the same information in a text format:

```json
{
    "name": "Rahul",
    "age": 19,
    "course": "B.Tech",
    "attendance": 85
}
```

### Difference between JavaScript Objects and JSON

| JavaScript Object | JSON |
|---|---|
| Keys can be unquoted | Keys must use double quotes |
| Supports functions | Does not support functions |
| Supports undefined | Does not support undefined |
| Can contain methods | Cannot contain methods |
| JavaScript data structure | Text-based data format |

### Why do we need JSON?

Suppose your frontend needs to communicate with a backend.

Your frontend sends a request:

```javascript
{
    name: "Rahul",
    course: "B.Tech"
}
```

The backend receives the information, processes it and sends a response.

JSON is a common format for exchanging this information.

### JSON.stringify()

Converts a JavaScript value into a JSON string.

```javascript
const student = {
    name: "Rahul",
    age: 19
};

const result = JSON.stringify(student);

console.log(result);
console.log(typeof result);
```

Output:

```text
{"name":"Rahul","age":19}
string
```

Why is this useful?

Because LocalStorage stores strings, not JavaScript objects.

Therefore, we convert objects into JSON strings before storing them.

### JSON.parse()

Converts a JSON string into a JavaScript value.

```javascript
const data = '{"name":"Rahul","age":19}';

const student = JSON.parse(data);

console.log(student.name);
console.log(student.age);
```

Output:

```text
Rahul
19
```

### Complete example

```javascript
const student = {
    name: "Rahul",
    attendance: 85
};

// Convert object into JSON string
const jsonData = JSON.stringify(student);

// Convert JSON string back into object
const originalData = JSON.parse(jsonData);

console.log(originalData.name);
```

Remember:

- JSON.stringify() = Object to JSON string.
- JSON.parse() = JSON string to JavaScript value.

---

## 2. LocalStorage

### What is LocalStorage?

LocalStorage is a browser feature that allows us to store data on a user's device.

The important thing is that the data remains available even after:

- Refreshing the page.
- Closing the browser.
- Opening the website again.

It remains until it is removed by the website or user, or browser storage is cleared.

### Why do we need LocalStorage?

Imagine you are building a student dashboard.

A student selects dark mode.

Without LocalStorage:
- The student selects dark mode.
- The page refreshes.
- The website returns to light mode.

With LocalStorage:
- The student selects dark mode.
- We save the preference.
- The page refreshes.
- We retrieve the saved preference.
- Dark mode remains active.

### Important LocalStorage methods

#### 1. setItem()

Stores data.

```javascript
localStorage.setItem("username", "Rahul");
```

Syntax:

```javascript
localStorage.setItem("key", "value");
```

#### 2. getItem()

Retrieves stored data.

```javascript
const name = localStorage.getItem("username");

console.log(name);
```

Output:

```text
Rahul
```

#### 3. removeItem()

Removes a particular item.

```javascript
localStorage.removeItem("username");
```

#### 4. clear()

Removes all LocalStorage items for the current website origin.

```javascript
localStorage.clear();
```

#### 5. key()

Returns the key at a particular index.

```javascript
localStorage.setItem("name", "Rahul");

console.log(localStorage.key(0));
```

### Important: LocalStorage stores strings!

Consider this:

```javascript
const student = {
    name: "Rahul",
    age: 19
};

localStorage.setItem("student", student);
```

This is incorrect for storing an object.

It converts the object into a string like:

```text
[object Object]
```

Instead, use JSON.stringify():

```javascript
localStorage.setItem(
    "student",
    JSON.stringify(student)
);
```

Retrieve it:

```javascript
const data = localStorage.getItem("student");

const student = JSON.parse(data);

console.log(student.name);
```

### Complete practical example

```javascript
const student = {
    name: "Rahul",
    course: "B.Tech",
    attendance: 85
};

// Save student information
localStorage.setItem(
    "student",
    JSON.stringify(student)
);

// Retrieve student information
const savedStudent = JSON.parse(
    localStorage.getItem("student")
);

console.log(savedStudent.name);
console.log(savedStudent.attendance);
```

### LocalStorage vs SessionStorage vs Cookies

| Feature | LocalStorage | SessionStorage | Cookies |
|---|---|---|---|
| Storage | Browser | Browser tab | Browser |
| Expiration | Until removed | Tab session | Configurable |
| Stores | Strings | Strings | Small text values |
| Sent automatically with HTTP requests | No | No | Yes, when applicable |
| Typical use | Preferences | Temporary tab data | Session-related data |

### How will LocalStorage help in our hackathon?

Suppose we build CampusOne.

We can use LocalStorage for:

1. Remembering the selected theme.
2. Saving dashboard preferences.
3. Remembering non-sensitive user settings.
4. Saving temporary form drafts.
5. Remembering recently viewed events.
6. Keeping non-sensitive UI state after refreshing.

IMPORTANT:

Do not store passwords, authentication tokens in insecure ways, payment information or sensitive student records in LocalStorage. It is accessible to JavaScript running on the page.

---

## 3. Fetch API

### What is Fetch API?

Fetch API allows JavaScript to communicate with external servers and APIs.

For example, imagine our college backend contains:

- Student attendance.
- Fee information.
- Timetable.
- College events.

Instead of manually writing all this information in HTML, we can request it from the backend.

This is where fetch() comes in.

### Basic syntax

```javascript
fetch("https://example.com/api/students")
    .then(response => response.json())
    .then(data => {
        console.log(data);
    });
```

Let's understand every part.

### Step 1: fetch()

```javascript
fetch("https://example.com/api/students")
```

Sends an HTTP request to the given URL.

By default, fetch() sends a GET request.

### Step 2: response

```javascript
.then(response => response.json())
```

The server sends a response.

response.json() reads the response body and converts its JSON data into a JavaScript value.

IMPORTANT:

response.json() is asynchronous. It returns a Promise.

### Step 3: data

```javascript
.then(data => {
    console.log(data);
});
```

Now we have the actual JavaScript data.

We can use it to update our webpage.

### Understanding Promises

A Promise represents the eventual result of an asynchronous operation.

It can have three states:

1. Pending: Operation is still running.
2. Fulfilled: Operation completed successfully.
3. Rejected: Operation failed.

For example, fetching student data takes time.

JavaScript does not need to freeze the entire webpage while waiting for the server.

It continues executing other code.

### Fetch using async/await

This is another way of writing the same operation.

```javascript
async function getStudents() {

    const response = await fetch(
        "https://example.com/api/students"
    );

    const data = await response.json();

    console.log(data);
}

getStudents();
```

Understand:

- async makes a function asynchronous.
- await waits for a Promise to settle inside an async function.
- fetch() returns a Promise.
- response.json() also returns a Promise.

### Handling errors with Fetch

IMPORTANT: Fetch does not automatically reject its Promise for HTTP errors such as 404 or 500.

We need to check response.ok.

```javascript
async function getStudents() {

    try {

        const response = await fetch(
            "https://example.com/api/students"
        );

        if (!response.ok) {
            throw new Error("Failed to fetch students");
        }

        const data = await response.json();

        console.log(data);

    } catch (error) {

        console.log("Error:", error.message);

    }
}

getStudents();
```

### GET and POST requests

GET is used to retrieve information.

```javascript
async function getStudents() {

    const response = await fetch(
        "https://example.com/api/students"
    );

    const data = await response.json();

    console.log(data);
}
```

POST is used to send information to the server.

```javascript
async function addStudent() {

    const student = {
        name: "Rahul",
        course: "B.Tech"
    };

    const response = await fetch(
        "https://example.com/api/students",
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(student)
        }
    );

    const data = await response.json();

    console.log(data);
}
```

Understand the POST properties:

- method: Specifies the HTTP method.
- headers: Provides information about the request.
- Content-Type: Tells the server that we are sending JSON.
- body: Contains the data being sent.
- JSON.stringify(): Converts the object into a JSON string.

### How will Fetch API help in our hackathon?

For CampusOne:

| Feature | Fetch API use |
|---|---|
| Attendance | Retrieve attendance from backend |
| Fees | Retrieve fee status |
| Timetable | Retrieve class schedule |
| Events | Retrieve upcoming events |
| Leave application | Send application to backend |
| Login | Send credentials to authentication endpoint |

IMPORTANT:

Fetch needs a real API endpoint. LocalStorage is not a replacement for a backend database.

---

## 4. Event Bubbling

### What is Event Bubbling?

Event bubbling means that when an event happens on a child element, the event propagates upward through its parent elements.

Example:

```html
<div id="parent">
    <button id="child">Click Me</button>
</div>
```

JavaScript:

```javascript
const parent = document.querySelector("#parent");

const child = document.querySelector("#child");

parent.addEventListener("click", function() {
    console.log("Parent clicked");
});

child.addEventListener("click", function() {
    console.log("Child clicked");
});
```

When we click the button, output:

```text
Child clicked
Parent clicked
```

Why?

Because the button is inside the div.

The event starts at the button and bubbles upward to the parent.

### Event propagation has three phases

1. Capturing phase: Event travels from the document toward the target.
2. Target phase: Event reaches the actual target.
3. Bubbling phase: Event travels upward through ancestors.

By default, addEventListener() listens during the bubbling phase.

To listen during capturing:

```javascript
parent.addEventListener(
    "click",
    function() {
        console.log("Parent capturing");
    },
    true
);
```

The third argument true enables capturing.

---

## 5. Event Delegation

### What is Event Delegation?

Event delegation means attaching one event listener to a parent element instead of attaching separate listeners to every child.

It works because of event bubbling.

Example:

```html
<div id="buttons">
    <button>Home</button>
    <button>About</button>
    <button>Contact</button>
</div>
```

Instead of writing three event listeners:

```javascript
const buttons = document.querySelectorAll("button");

buttons.forEach(button => {
    button.addEventListener("click", function() {
        console.log(this.textContent);
    });
});
```

We can use event delegation:

```javascript
const container = document.querySelector("#buttons");

container.addEventListener("click", function(event) {

    if (event.target.tagName === "BUTTON") {

        console.log(event.target.textContent);

    }

});
```

Now one parent listener handles all three buttons.

### Why is Event Delegation useful?

Imagine our hackathon project displays 100 upcoming college events.

Each event has a Register button.

Instead of adding 100 separate event listeners, we can attach one listener to the event container.

It is also useful when new elements are dynamically added because the parent listener can handle events from those new children too.

### Important: target vs closest()

Sometimes you click an icon or span inside a button.

Then event.target may be the icon instead of the button.

A better approach:

```javascript
container.addEventListener("click", function(event) {

    const button = event.target.closest("button");

    if (button && container.contains(button)) {
        console.log(button.textContent);
    }

});
```

closest() searches the element itself and then its ancestors for a matching selector.

---

## 6. Forms

Forms collect information from users.

For example:
- Login forms.
- Registration forms.
- Feedback forms.
- Leave applications.
- Event registration.

### Basic HTML form

```html
<form id="myForm">

    <input type="text" id="name">

    <input type="email" id="email">

    <input type="checkbox" id="agree">

    <button type="submit">Submit</button>

</form>
```

### Handling form submission

```javascript
const form = document.querySelector("#myForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.querySelector("#name").value;

    console.log(name);

});
```

Understand each part:

- submit: Event that occurs when a form is submitted.
- event: Contains information about the event.
- preventDefault(): Prevents the browser's default form submission behavior.
- value: Retrieves the input's current value.

### 1. .value

Gets or changes the value of an input.

```javascript
const name = document.querySelector("#name");

console.log(name.value);

// Change value
name.value = "Rahul";
```

### 2. .checked

Used for checkboxes and radio buttons.

```javascript
const checkbox = document.querySelector("#agree");

if (checkbox.checked) {
    console.log("Accepted");
}
```

It returns true or false.

### 3. .disabled

Disables or enables an input or button.

```javascript
const button = document.querySelector("#submit");

button.disabled = true;
```

To enable it:

```javascript
button.disabled = false;
```

### 4. .focus()

Moves the cursor to a particular input.

```javascript
const name = document.querySelector("#name");

name.focus();
```

Useful when a user forgets to enter their name.

### 5. .reset()

Resets form controls to their initial values.

```javascript
const form = document.querySelector("#myForm");

form.reset();
```

IMPORTANT: reset() restores the original default values. It does not necessarily make every field empty.

### 6. FormData

FormData collects form values into a convenient structure.

HTML:

```html
<form id="myForm">

    <input name="username" value="Rahul">

    <input name="email" value="rahul@gmail.com">

    <button type="submit">Submit</button>

</form>
```

JavaScript:

```javascript
const form = document.querySelector("#myForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const formData = new FormData(form);

    console.log(formData.get("username"));

    console.log(formData.get("email"));

});
```

Output:

```text
Rahul
rahul@gmail.com
```

IMPORTANT:

FormData uses the name attribute, not the id attribute, to identify form fields.

You can also convert it into an object:

```javascript
const formData = new FormData(form);

const data = Object.fromEntries(formData.entries());

console.log(data);
```

For multiple values with the same name, use getAll() rather than get().

### 7. Form Validation

Form validation means checking whether user input is correct before accepting it.

HTML provides built-in validation.

```html
<form id="myForm">

    <input
        type="text"
        id="name"
        required
        minlength="3"
    >

    <input
        type="email"
        id="email"
        required
    >

    <button type="submit">Submit</button>

</form>
```

Important HTML attributes:

- required: Field cannot be empty.
- minlength: Minimum number of characters.
- maxlength: Maximum number of characters.
- min: Minimum numerical/date value.
- max: Maximum numerical/date value.
- pattern: Specifies a regular-expression pattern.
- type="email": Checks basic email format.

JavaScript validation:

```javascript
const form = document.querySelector("#myForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.querySelector("#name");

    if (name.value.trim() === "") {

        alert("Name is required");

        name.focus();

        return;
    }

    if (name.value.trim().length < 3) {

        alert("Name must contain at least 3 characters");

        name.focus();

        return;
    }

    console.log("Form submitted successfully");

});
```

### Why use trim()?

trim() removes whitespace from the beginning and end of a string.

```javascript
const name = "   Rahul   ";

console.log(name.trim());
```

Output:

```text
Rahul
```

Without trim(), a user could enter only spaces and pass a basic non-empty check.

For production applications, validation must also happen on the backend. Frontend validation alone is not secure.

---

## 7. The Event Object

### What is an event object?

Whenever an event occurs, the browser provides an event object containing information about that event.

Example:

```javascript
button.addEventListener("click", function(event) {

    console.log(event);

});
```

The event object can tell us:

- Which element triggered the event.
- Which event occurred.
- Which mouse button was clicked.
- Whether the event can bubble.
- Whether the default browser behavior was prevented.

### 1. event

Represents information about the event.

```javascript
button.addEventListener("click", function(event) {

    console.log(event.type);

});
```

Output:

```text
click
```

### 2. event.target

Returns the element where the event originally occurred.

```javascript
button.addEventListener("click", function(event) {

    console.log(event.target);

});
```

### 3. event.currentTarget

Returns the element whose event listener is currently executing.

```javascript
parent.addEventListener("click", function(event) {

    console.log(event.target);

    console.log(event.currentTarget);

});
```

Suppose a button is inside a div and we click the button.

During the parent's listener:

- event.target = button.
- event.currentTarget = parent div.

This is one of the most important differences to understand.

### 4. event.preventDefault()

Prevents the default browser behavior.

Example:

```javascript
const link = document.querySelector("a");

link.addEventListener("click", function(event) {

    event.preventDefault();

    console.log("Navigation prevented");

});
```

Normally, clicking a link navigates to another page.

preventDefault() stops that behavior.

### 5. event.stopPropagation()

Stops the event from propagating further through the DOM.

```javascript
parent.addEventListener("click", function() {

    console.log("Parent clicked");

});

child.addEventListener("click", function(event) {

    event.stopPropagation();

    console.log("Child clicked");

});
```

Output:

```text
Child clicked
```

The parent listener does not receive the bubbling click.

### Difference between preventDefault() and stopPropagation()

| preventDefault() | stopPropagation() |
|---|---|
| Stops default browser behavior | Stops event propagation |
| Does not stop bubbling by itself | Does not automatically prevent default behavior |
| Useful for forms and links | Useful for controlling event propagation |

---

## DAY 2 — Hackathon Application

For a CampusOne-style application:

1. JSON: Represent student and event data.
2. LocalStorage: Remember theme and non-sensitive preferences.
3. Fetch API: Retrieve attendance, fees and events from a backend.
4. Event Bubbling: Understand how clicks travel through the DOM.
5. Event Delegation: Handle many event registration buttons using one listener.
6. Forms: Collect leave applications and event registrations.
7. Event Object: Identify which element the user interacted with.

### Important things to remember

- LocalStorage stores strings.
- JSON.stringify() converts JavaScript values into JSON strings.
- JSON.parse() converts JSON strings into JavaScript values.
- Fetch returns a Promise.
- response.json() also returns a Promise.
- Fetch does not reject automatically for HTTP 404 or 500 responses.
- Event delegation relies on event bubbling.
- event.target and event.currentTarget are different.
- preventDefault() and stopPropagation() do different things.
- FormData uses name attributes to collect form values.
