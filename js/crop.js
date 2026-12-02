// Smart Agriculture - Crop Recommendation System

const cropForm = document.getElementById("cropForm");

cropForm.addEventListener("submit", function(event) {

    // Prevent the page from refreshing
    event.preventDefault();

    // Get farmer input values
    const ph = Number(document.getElementById("ph").value);
    const nitrogen = Number(document.getElementById("nitrogen").value);
    const phosphorus = Number(document.getElementById("phosphorus").value);
    const potassium = Number(document.getElementById("potassium").value);

    const soil = document.getElementById("soil").value;
    const season = document.getElementById("season").value;

    const result = document.getElementById("result");

    // Validate the values
    if (
        !Number.isFinite(ph) ||
        !Number.isFinite(nitrogen) ||
        !Number.isFinite(phosphorus) ||
        !Number.isFinite(potassium) ||
        ph < 0 || ph > 14 ||
        nitrogen < 0 || nitrogen > 200 ||
        phosphorus < 0 || phosphorus > 200 ||
        potassium < 0 || potassium > 200
    ) {
        result.innerHTML = "<p>Please enter valid soil values.</p>";
        return;
    }

    // Sample crop suitability rules for demonstration
    const crops = [
        {
            name: "Rice",
            soils: ["clay", "loamy"],
            seasons: ["kharif"],
            phMin: 5.5,
            phMax: 7.0,
            nMin: 40,
            pMin: 20,
            kMin: 20
        },
        {
            name: "Maize",
            soils: ["loamy", "sandy"],
            seasons: ["kharif", "rabi"],
            phMin: 5.5,
            phMax: 7.5,
            nMin: 40,
            pMin: 20,
            kMin: 20
        },
        {
            name: "Groundnut",
            soils: ["sandy", "loamy"],
            seasons: ["kharif", "rabi"],
            phMin: 6.0,
            phMax: 7.5,
            nMin: 10,
            pMin: 20,
            kMin: 20
        },
        {
            name: "Cotton",
            soils: ["black", "loamy"],
            seasons: ["kharif"],
            phMin: 5.8,
            phMax: 8.0,
            nMin: 20,
            pMin: 20,
            kMin: 30
        },
        {
            name: "Millets",
            soils: ["sandy", "red", "loamy"],
            seasons: ["kharif", "rabi"],
            phMin: 5.0,
            phMax: 7.5,
            nMin: 10,
            pMin: 10,
            kMin: 10
        }
    ];

    // Find crops that match the sample rules
    const recommendations = crops.filter(function(crop) {

        return (
            crop.soils.includes(soil) &&
            crop.seasons.includes(season) &&
            ph >= crop.phMin &&
            ph <= crop.phMax &&
            nitrogen >= crop.nMin &&
            phosphorus >= crop.pMin &&
            potassium >= crop.kMin
        );

    });

    // Display the recommendations
    if (recommendations.length === 0) {

        result.innerHTML = `
            <div class="crop-card">
                <h3>No matching crop found</h3>
                <p>Try checking your soil values and farming season.
                You can also consult a local agricultural expert.</p>
            </div>
        `;

    } else {

        let output = "<h2>Suggested Crops 🌱</h2>";

        recommendations.forEach(function(crop) {

            output += `
                <div class="crop-card">
                    <h3>🌾 ${crop.name}</h3>
                    <p>Matches the selected soil type, season,
                    pH and sample nutrient requirements.</p>
                </div>
            `;

        });

        result.innerHTML = output;

    }

});

console.log("Crop Recommendation System Loaded Successfully!");