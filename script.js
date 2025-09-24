let result = document.getElementById('result');

function display(val) {
    if (result.innerHTML === '0') {
        result.innerHTML = val;
    } else {
        result.innerHTML += val;
    }
}

function clearScreen() {
    result.innerHTML = '0';
}

function backspace() {
    result.innerHTML = result.innerHTML.slice(0, -1);
    if (result.innerHTML === '') {
        result.innerHTML = '0';
    }
}

function calculate() {
    try {
        result.innerHTML = eval(result.innerHTML);
    } catch (err) {
        result.innerHTML = 'Error';
    }
}