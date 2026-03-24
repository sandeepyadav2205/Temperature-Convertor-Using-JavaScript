let CelsiusInput = document.querySelector("#Celsius");
let FahrenheitInput = document.querySelector("#Fahrenheit");
let KelvinInput = document.querySelector("#Kelvin");


CelsiusInput.addEventListener("keyup", () => {
    if (CelsiusInput.value != "") {
        let CelsiusValue = CelsiusInput.value;
        let FahrenheitValue = (CelsiusValue * 1.8) + 32;
        let KelvinValue = CelsiusValue + 273.15;

        FahrenheitInput.value = FahrenheitValue;
        KelvinInput.value = KelvinValue;
    }

})

FahrenheitInput.addEventListener("keyup", () => {
    if (FahrenheitInput.value != "") {
        let FahrenheitValue = FahrenheitInput.value;
        let CelsiusValue = (FahrenheitValue - 32) * 1.8;
        let KelvinValue = ((FahrenheitValue - 32) * 1.8) + 273.15;

        CelsiusInput.value = CelsiusValue;
        KelvinInput.value = KelvinValue;
    }

})

KelvinInput.addEventListener("keyup", () => {
    if (KelvinInput.value != "") {
        let KelvinValue = KelvinInput.value;
        let CelsiusValue = KelvinValue - 273.15;
        let FahrenheitValue = ((KelvinValue - 273.15) * 1.8) + 32;

        CelsiusInput.value = CelsiusValue;
        FahrenheitInput.value = FahrenheitValue;
    }

})