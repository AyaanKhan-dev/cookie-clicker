let points = 0;
let clickValue = 1; // click
let autoValue = 0;  // auto increase
let autoInterval = null;

const pointsDisplay = document.getElementById("points");
const cookieBtn = document.getElementById("cookieBtn");
const buttons = document.querySelectorAll(".upgrade-btn");

cookieBtn.addEventListener("click", () => {
  points += clickValue;
  updatePoints();
});

function updatePoints() {
  pointsDisplay.textContent = "Points: " + points.toLocaleString();
  checkButtons();
}

function checkButtons() {
  buttons.forEach(button => {
    const cost = parseInt(button.parentElement.getAttribute("data-cost"));
    if (points >= cost && !button.classList.contains("bought")) {
      button.classList.remove("disabled");
      button.disabled = false;
    } else if (!button.classList.contains("bought")) {
      button.classList.add("disabled");
      button.disabled = true;
    }
  });
}

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const parent = button.parentElement;
    const cost = parseInt(parent.getAttribute("data-cost"));

    if (points >= cost && !button.classList.contains("bought")) {
      points -= cost;
      button.textContent = "BOUGHT";
      button.classList.add("bought");
      button.disabled = true;

      const type = parent.getAttribute("data-type");

      if (type === "click") {
        clickValue += parseInt(parent.getAttribute("data-value")); // stack
      } else if (type === "auto") {
        autoValue += parseInt(parent.getAttribute("data-value"));
        if (!autoInterval) {
          autoInterval = setInterval(() => {
            points += autoValue;
            updatePoints();
          }, 1000);
        }
      }

      updatePoints();
    }
  });
});

updatePoints();