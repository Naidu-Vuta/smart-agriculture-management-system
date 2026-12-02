// Smart Agriculture - Irrigation Management

const irrigationForm =
    document.getElementById("irrigationForm");

const irrigationResult =
    document.getElementById("irrigationResult");

irrigationForm.addEventListener("submit", function(event) {

    // Stop the page from refreshing
    event.preventDefault();

    // Get the farmer's inputs
    const moistureInput =
        document.getElementById("moisture").value;

    const moisture = Number(moistureInput);

    const crop = document.getElementById("crop").value;

    const soil = document.getElementById("soil").value;

    // Check the moisture value
    if (
        moistureInput.trim() === "" ||
        !Number.isFinite(moisture) ||
        moisture < 0 ||
        moisture > 100
    ) {
        irrigationResult.innerHTML = `
            <div class="irrigation-card">
                <h2>Invalid Input</h2>
                <p>Enter soil moisture between 0 and 100.</p>
            </div>
        `;

        return;
    }

    let status;
    let suggestion;

    // Demonstration thresholds only
    if (moisture < 30) {

        status = "Low Soil Moisture";

        suggestion =
            "Check the crop's water requirement and consider irrigation if appropriate.";

    } else if (moisture < 60) {

        status = "Moderate Soil Moisture";

        suggestion =
            "Continue monitoring soil moisture and check the crop's water needs.";

    } else {

        status = "High Soil Moisture";

        suggestion =
            "Avoid adding water for now. Check drainage and monitor the soil.";

    }

    // Display the result
    irrigationResult.innerHTML = `
        <div class="irrigation-card">

            <h2>💧 Irrigation Status</h2>

            <p><strong>Soil Moisture:</strong>
                ${moisture}%</p>

            <p><strong>Selected Crop:</strong>
                ${crop}</p>

            <p><strong>Soil Type:</strong>
                ${soil}</p>

            <p><strong>Status:</strong>
                ${status}</p>

            <p><strong>Suggestion:</strong>
                ${suggestion}</p>

        </div>
    `;

});

console.log("Irrigation Management System Loaded Successfully!");