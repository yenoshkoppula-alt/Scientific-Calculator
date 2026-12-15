function calculate(value) {
    document.getElementById("display").value += value;
}

function solve() {
    try {
        document.getElementById("display").value =
        eval(document.getElementById("display").value);
    } catch {
        document.getElementById("display").value = "Error";
    }
}

function clearDisplay() {
    document.getElementById("display").value = "";
}

// Advanced scientific functions
function square() {
    let x = Number(document.getElementById("display").value);
    document.getElementById("display").value = x * x;
}

function squareRoot() {
    let x = Number(document.getElementById("display").value);
    document.getElementById("display").value = Math.sqrt(x);
}
