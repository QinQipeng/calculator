function newRow(parent) {
    const row = document.createElement('div');
    row.classList.add('row');
    parent.appendChild(row);
    return row;
}

function createButton(name, parent) {
    const button = document.createElement('button');
    button.classList.add('button');
    const front = document.createElement('span')
    front.classList.add('front');
    front.textContent = name;

    button.appendChild(front);
    parent.appendChild(button);
    return button;
}

function initialize_calculator() {
    displayer.classList.add("displayer", "tiny5-regular");
    displayer.textContent = '0'
    container.appendChild(displayer);

    let row = null;
    options.forEach((item, index) => {
        if ((index < 2 && index % 2 == 0) || ((index - 2) % 4 == 0) && index >= 2) {
            row = newRow(container);
        }
        const button = createButton(item, row);
        if (['+', '-', '*', '/'].includes(item)) {
            button.classList.add('operation');
        }
        else if (['CA', 'Back', '='].includes(item)) {
            button.classList.add('special');
        }

    });
}

function getType(input) {
    let type = '';
    if (!isNaN(input)) {
        type = 'digit';
    } else if (['+', '-', '*', '/'].includes(input)) {
        type = 'operator'
    } else if (input == '.') {
        type = 'decimal-point'
    } else {
        type = 'special'
    }
    return type;
}

function updateExp(input, expression) {
    const n = expression.length;
    if (getType(input) == 'special') return;   // does not display special button to the screen

    if (getType(input) == 'operator') {
        if (getType(expression.at(-1)) == 'operator') return    //does nothing for invalid expression of consecutive operator
    } else if (getType(expression.at(-1)) == 'digit') {
        if (expression[0] == '0' && getType(input) == 'digit') { // initial state
            expression[0] = input;  // replace the initial 0 with the digit
            return;
        }
        else if (getType(input) == 'decimal-point') {
            if (expression.at(-1).includes('.')) return //does not allow multiple decimal point.
        }
        expression[n - 1] = expression[n - 1] + input;
        return;
    }
    expression.push(input);
}

function operate(expression) {
    const a = parseFloat(expression[0]), b = parseFloat(expression[2]), o = expression[1];
    let ans = 0;
    switch (o) {
        case '+': ans = a + b; break;
        case '-': ans = a - b; break;
        case '*': ans = a * b; break;
        case '/': ans = a / b; break;
    }
    return String(Number.isInteger(ans) ? parseInt(ans) : ans.toFixed(2));
}

function calculator(input) {
    if (getType(input) == 'special' || (getType(input) == 'operator' && expression.length == 3)) {
        if (input == 'CA') {
            expression = ['0'];
        } else if (input == 'Back') {
            if (expression.at(-1).length == 1) {
                if (expression.length == 1) expression[0] = '0'; // boundary case, where only one digit left
                else expression.pop();
            } else {
                expression.splice(-1, 1, expression.at(-1).slice(0, expression.at(-1).length - 1));
            }
        } else {
            if (expression.length > 2) {
                let ans = operate(expression);
                if (ans == 'Infinity') ans = 'DivBy0';
                expression = [ans];
            }
        }
    }
    updateExp(input, expression);
    displayer.textContent = expression.join('');
    if (expression[0] == 'DivBy0') expression = ['0'];
    console.log(expression);
}


let options = ["CA", "Back", "9", "8", "7", "+", "6", "5", "4", "-", "3", "2", "1", "*", "0", ".", "=", "/"]
let expression = ['0'];

const container = document.querySelector("div.container");
const displayer = document.createElement("div");
initialize_calculator();

const width = window.getComputedStyle(container).getPropertyValue("width");
container.style['max-width'] = width;

const buttonsList = document.querySelectorAll('button');
buttonsList.forEach((button) => {
    button.addEventListener('click', (event) => {
        const key = event.target.textContent;
        calculator(key);
    })
})

window.addEventListener('keydown', (event) => {
    const key = event.key == 'Enter' ? '=' : event.key;
    if (options.includes(key)) calculator(key);
})