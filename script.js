const formulaSelect = document.getElementById("formula");
const inputFields = document.getElementById("inputFields");
const physicsForm = document.getElementById("physicsForm");
const result = document.getElementById("result");

// Show input boxes according to selected formula
function renderInputs() {
    const groups = inputFields.querySelectorAll(".input-group");

    groups.forEach(group => {
        const active = group.dataset.formula === formulaSelect.value;

        group.hidden = !active;

        group.querySelectorAll("input").forEach(input => {
            input.disabled = !active;
            input.required = active;

            if (!active) {
                input.value = "";
            }
        });
    });
}

renderInputs();

formulaSelect.addEventListener("change", function () {
    renderInputs();
    result.textContent = "Enter values and calculate.";
});

// Calculate result
physicsForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const activeInputs =
        inputFields.querySelectorAll(".input-group:not([hidden]) input");

    const values = {};
    let valid = true;

    activeInputs.forEach(input => {
        const value = Number(input.value);

        if (input.value.trim() === "" || !Number.isFinite(value) || value < 0) {
            input.setCustomValidity("Please enter a valid non-negative number.");
            input.reportValidity();
            valid = false;
        } else {
            input.setCustomValidity("");
            values[input.name] = value;
        }
    });

    if (!valid) {
        result.textContent = "Please enter valid values.";
        return;
    }

    let answer;
    let unit;
    let formula;

    switch (formulaSelect.value) {

        case "force":
            answer = values.mass * values.acceleration;
            unit = "Newton (N)";
            formula = "F = m × a";
            break;

        case "speed":
            if (values.time === 0) {
                result.textContent = "Time cannot be zero.";
                return;
            }
            answer = values.distance / values.time;
            unit = "m/s";
            formula = "v = d / t";
            break;

        case "kinetic":
            answer = 0.5 * values["mass-kinetic"] * values.velocity ** 2;
            unit = "Joule (J)";
            formula = "KE = ½mv²";
            break;

        case "ohm":
            answer = values["current-ohm"] * values.resistance;
            unit = "Volt (V)";
            formula = "V = I × R";
            break;

        case "power":
            answer = values.voltage * values["current-power"];
            unit = "Watt (W)";
            formula = "P = V × I";
            break;

        case "wave":
            answer = values.frequency * values.wavelength;
            unit = "m/s";
            formula = "v = f × λ";
            break;
    }

    result.textContent =
        formula + " = " + Number(answer.toFixed(6)) + " " + unit;
});

// Reset calculator
physicsForm.addEventListener("reset", function () {
    setTimeout(function () {
        renderInputs();
        result.textContent = "Your answer will appear here.";
    }, 0);
});

// Mark active navigation link
document.querySelectorAll("nav a.active").forEach(link => {
    link.setAttribute("aria-current", "page");
});
