var heading = document.getElementById("heading");
var subtext = document.getElementById("subtext");
var output = document.getElementById("output");


var choice = prompt(
  "Choose one option:\n" +
  "1. forward (Forward Counting)\n" +
  "2. backward (Backward Counting)\n" +
  "3. table (Multiplication Table)\n" +
  "4. odd (Odd Numbers)\n" +
  "5. even (Even Numbers)"
);

if (choice !== null) {
  choice = choice.toLowerCase().trim();
}


if (choice === "forward" || choice === "forward counting" || choice === "1") {
  var start = Number(prompt("Enter the starting number:"));
  var end = Number(prompt("Enter the ending number:"));

  if (isNaN(start) || isNaN(end) || start > end) {
    heading.innerHTML = "Oops!";
    output.innerHTML = "<div class='error'>Please enter valid numbers (start should be smaller than or equal to end).</div>";
  } else {
    heading.innerHTML = "Forward Counting";
    subtext.innerHTML = "From " + start + " to " + end;
    var html = "<div class='numbers-box'>";
    for (var i = start; i <= end; i++) {
      html += "<div class='num-badge'>" + i + "</div>";
    }
    html += "</div>";
    output.innerHTML = html;
  }

} else if (choice === "backward" || choice === "backward counting" || choice === "2") {
  var start = Number(prompt("Enter the starting number (bigger number):"));
  var end = Number(prompt("Enter the ending number (smaller number):"));

  if (isNaN(start) || isNaN(end) || start < end) {
    heading.innerHTML = "Oops!";
    output.innerHTML = "<div class='error'>Please enter valid numbers (start should be bigger than or equal to end).</div>";
  } else {
    heading.innerHTML = "Backward Counting";
    subtext.innerHTML = "From " + start + " down to " + end;
    var html = "<div class='numbers-box'>";
    for (var i = start; i >= end; i--) {
      html += "<div class='num-badge'>" + i + "</div>";
    }
    html += "</div>";
    output.innerHTML = html;
  }

} else if (choice === "table" || choice === "multiplication table" || choice === "3") {
  var num = Number(prompt("Which number's table do you want?"));
  var length = Number(prompt("Up to how many times? (e.g. 10)"));

  if (isNaN(num) || isNaN(length) || length <= 0) {
    heading.innerHTML = "Oops!";
    output.innerHTML = "<div class='error'>Please enter valid positive numbers.</div>";
  } else {
    heading.innerHTML = "Table of " + num;
    subtext.innerHTML = "Multiplication table up to " + length;
    var html = "";
    for (var i = 1; i <= length; i++) {
      html += "<div class='table-row'>" + num + " × " + i + " = " + (num * i) + "</div>";
    }
    output.innerHTML = html;
  }

} else if (choice === "odd" || choice === "odd numbers" || choice === "4") {
  var start = Number(prompt("Enter the starting number:"));
  var end = Number(prompt("Enter the ending number:"));

  if (isNaN(start) || isNaN(end) || start > end) {
    heading.innerHTML = "Oops!";
    output.innerHTML = "<div class='error'>Please enter valid numbers (start should be smaller than or equal to end).</div>";
  } else {
    heading.innerHTML = "Odd Numbers";
    subtext.innerHTML = "Between " + start + " and " + end;
    var html = "<div class='numbers-box'>";
    for (var i = start; i <= end; i++) {
      if (i % 2 !== 0) {
        html += "<div class='num-badge'>" + i + "</div>";
      }
    }
    html += "</div>";
    output.innerHTML = html;
  }

} else if (choice === "even" || choice === "even numbers" || choice === "5") {
  var start = Number(prompt("Enter the starting number:"));
  var end = Number(prompt("Enter the ending number:"));

  if (isNaN(start) || isNaN(end) || start > end) {
    heading.innerHTML = "Oops!";
    output.innerHTML = "<div class='error'>Please enter valid numbers (start should be smaller than or equal to end).</div>";
  } else {
    heading.innerHTML = "Even Numbers";
    subtext.innerHTML = "Between " + start + " and " + end;
    var html = "<div class='numbers-box'>";
    for (var i = start; i <= end; i++) {
      if (i % 2 === 0) {
        html += "<div class='num-badge'>" + i + "</div>";
      }
    }
    html += "</div>";
    output.innerHTML = html;
  }

} else {
  heading.innerHTML = "Invalid Choice";
  output.innerHTML = "<div class='error'>You didn't select a valid option. Refresh again and type forward, backward, table, odd, or even.</div>";
}