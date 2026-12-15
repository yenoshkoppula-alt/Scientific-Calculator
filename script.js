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