JS Number Generator 🔢

An interactive, beginner-friendly JavaScript web project that uses browser prompt() dialogs to generate number sequences and multiplication tables, then displays the results in a clean, styled UI.

✨ Features

When the page loads, a prompt menu asks the user to choose one of the following options (by typing the number or the word):

Forward Counting (1 or forward) — Counts upward from a starting number to an ending number.

Backward Counting (2 or backward) — Counts downward from a larger number to a smaller number.

Multiplication Table (3 or table) — Generates a formatted times table for any number up to a chosen limit.

Odd Numbers (4 or odd) — Finds and displays all odd numbers within a chosen range.

Even Numbers (5 or even) — Finds and displays all even numbers within a chosen range.

🛠️ Built With

HTML5 — Page structure and result container

CSS3 — Gradient background, card layout, and rounded number badges

JavaScript (Vanilla JS) — prompt(), if / else if / else, for loops, and DOM manipulation (innerHTML)

📁 Project Structure
js-number-generator/
├── index.html   # Main HTML layout
├── style.css    # Styling for the card, badges, and buttons
└── script.js    # Prompt logic, loops, and output rendering


🚀 How to Run

Open the js-number-generator folder in your file explorer or VS Code.

Double-click index.html (or open it with Live Server in VS Code).

Choose an option in the browser prompt() box and follow the next prompts for your start/end numbers or table limit.

View the styled output directly on the page!

💡 Input Validation

The script automatically checks for invalid inputs (such as non-numeric values or reversed ranges) and displays a helpful error message so the user can try again.

👨‍💻 Author

Created as a basic JavaScript class project.