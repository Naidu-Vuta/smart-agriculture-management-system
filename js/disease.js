const diseaseForm = document.getElementById("diseaseForm");
const leafImage = document.getElementById("leafImage");
const imageResult = document.getElementById("imageResult");
const diseaseResult = document.getElementById("diseaseResult");

const API_URL = "http://127.0.0.1:5000/predict";

leafImage.addEventListener("change", function () {
    const file = leafImage.files[0];

    imageResult.innerHTML = "";
    diseaseResult.innerHTML = "";

    if (!file) {
        return;
    }

    if (!file.type.startsWith("image/")) {
        imageResult.innerHTML = "<p style='color:red;'>Please upload a valid image file.</p>";
        leafImage.value = "";
        return;
    }

    const reader = new FileReader();

    reader.onload = function (event) {
        imageResult.innerHTML = `
            <p style="color:green;">Image selected successfully.</p>
            <img src="${event.target.result}" alt="Selected crop leaf" style="max-width:300px; width:100%; border-radius:12px; margin-top:10px;">
        `;
    };

    reader.readAsDataURL(file);
});

diseaseForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const file = leafImage.files[0];

    if (!file) {
        diseaseResult.innerHTML = "<p style='color:red;'>Please select a leaf image first.</p>";
        return;
    }

    diseaseResult.innerHTML = "<p style='color:#1565c0;'>Analyzing leaf image... Please wait.</p>";

    const formData = new FormData();
    formData.append("image", file);

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            body: formData
        });

        const data = await response.json();

        if (!data.success) {
            diseaseResult.innerHTML = `<p style="color:red;">${data.error}</p>`;
            return;
        }

        const label = data.prediction.replace(/___/g, " - ").replace(/_/g, " ");

        const warning = data.confidence < 60
            ? "<p style='color:red;'>Low confidence. Try a clearer, close-up photo of a single leaf.</p>"
            : "";

        diseaseResult.innerHTML = `
            <div style="background:#fff; padding:20px; border-radius:12px; box-shadow:0 4px 12px rgba(0,0,0,0.1); margin-top:20px;">
                <h3 style="color:#2e7d32;">AI Detection Result</h3>
                <p><strong>Detected Condition:</strong> ${label}</p>
                <p><strong>Confidence:</strong> ${data.confidence}%</p>
                ${warning}
            </div>
        `;

    } catch (error) {
        diseaseResult.innerHTML = `
            <p style="color:red;">
                Could not connect to the AI server.
                Make sure Flask is running: python backend\\app.py
            </p>
        `;
    }
});