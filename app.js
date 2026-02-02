function convertTemperature() {
    // Get the selected scale and input temperature
    const scale = document.getElementById("scale").value;
    const temp = parseFloat(document.getElementById("inputTemp").value);
    
    let kelvinResult = '';
    let celsiusResult = '';
    let fahrenheitResult = '';

    // Check if input temperature is a valid number
    if (isNaN(temp)) {
        alert("Please enter a valid number for temperature.");
        return;
    }

    // Check if the user selected a scale
    if (!scale) {
        alert("Please select a temperature scale.");
        return;
    }

    // Clear previous results
    document.getElementById("kelvin").innerText = '';
    document.getElementById("celsius").innerText = '';
    document.getElementById("fahrenheit").innerText = '';

    // Convert based on selected scale
    if (scale === "celsius") {
        // Check if Celsius value is above absolute zero in Kelvin
        if (temp < -273.15) {
            alert("Celsius temperature cannot be below absolute zero (-273.15°C).");
            return;
        }
        kelvinResult = temp + 273.15;
        fahrenheitResult = (temp * 1.8) + 32;
        celsiusResult = temp;
    } else if (scale === "fahrenheit") {
        // Check if Fahrenheit value is below absolute zero in Kelvin
        if (temp < -459.67) {
            alert("Fahrenheit temperature cannot be below absolute zero (-459.67°F).");
            return;
        }
        celsiusResult = (temp - 32) / 1.8;
        kelvinResult = (temp - 32) / 1.8 + 273.15;
        fahrenheitResult = temp;
    } else if (scale === "kelvin") {
        // Check if Kelvin value is below absolute zero
        if (temp < 0) {
            alert("Kelvin temperature cannot be below absolute zero (0 K).");
            return;
        }
        celsiusResult = temp - 273.15;
        fahrenheitResult = (temp - 273.15) * 1.8 + 32;
        kelvinResult = temp;
    }

    // Update the results on the page
    document.getElementById("kelvin").innerText = `Kelvin: ${kelvinResult.toFixed(2)} K`;
    document.getElementById("celsius").innerText = `Celsius: ${celsiusResult.toFixed(2)} °C`;
    document.getElementById("fahrenheit").innerText = `Fahrenheit: ${fahrenheitResult.toFixed(2)} °F`;
}
