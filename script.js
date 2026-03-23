const output = document.getElementById('output');
const equationDisplay = document.getElementById('equation');
let currentInput = "";

document.querySelectorAll('button').forEach(button => {
    button.addEventListener('click', () => {
        const val = button.innerText;

        if (val === 'ENTER') {
            try {
                let formula = currentInput.replace(/×/g, '*').replace(/÷/g, '/');
                equationDisplay.innerText = currentInput;
                output.innerText = eval(formula);
                currentInput = output.innerText;
            } catch {
                output.innerText = "Error";
            }
        } else if (val === 'clear') {
            currentInput = "";
            output.innerText = "0";
            equationDisplay.innerText = "";
        } else if (val === 'del') {
            currentInput = currentInput.slice(0, -1);
            output.innerText = currentInput || "0";
        } else {
            currentInput += val;
            output.innerText = currentInput;
        }
    });
});