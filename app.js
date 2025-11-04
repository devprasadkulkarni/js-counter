let count = 0;
let counter = document.getElementById("counter");
let buttons = document.querySelectorAll(".btn");

counter.textContent = count;

buttons.forEach((button) => {
    button.addEventListener("click", () => {
        if (button.textContent.includes("Increment")) {
            count++;
        } else if (button.textContent.includes("Decrement")) {
            if (count > 0) {
                count--;
            }
        } else if (button.textContent.includes("Reset")) {
            count = 0;
        }
        counter.textContent = count;
    });
});
