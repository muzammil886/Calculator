let display = document.getElementById("display");
let buttons = document.querySelectorAll(".btn");

let expression = "";

buttons.forEach(button => {
    button.addEventListener("click", () => {
        let value = button.innerText;

        if (value === "AC") {
            expression = "";
            display.value = "";
        } 
        else if (value === "DEL") {
            expression = expression.substring(0, expression.length-1);
            display.value = expression;
        } 
        else if (value === "=") {
            try {
                expression = eval(expression).toString();
                display.value = expression;
            } catch {
                display.value = "Error";
                expression = "";
            }
        } 
        else {
            expression += value;
            display.value = expression;
        }
    });
});

