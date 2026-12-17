var input = document.getElementById("emailInput");
var btn = document.getElementById("nextBtn");
var error = document.getElementById("errorMsg");

function checkEmail() {
    if (input.value === "amir_hosein") {
        btn.style.backgroundColor = "#0077ff";
        btn.style.color = "#fff";
        btn.style.pointerEvents = "auto";
        error.style.display = "none";
        btn.setAttribute("href", "https://amirhosein1392.github.io/miket1405/");
    } else {
        btn.style.backgroundColor = "#d9d9d9";
        btn.style.color = "#777";
        btn.style.pointerEvents = "none";
        if (input.value.length > 0) {
            error.style.display = "inline";
        } else {
            error.style.display = "none";
        }
    }
}

input.oninput = checkEmail;
checkEmail();