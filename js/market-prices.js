const API_URL = "http://127.0.0.1:5000/api/market-prices";

let marketPrices = [];

// Load actual market prices from Flask API
async function loadMarketPrices() {

    const table = document.getElementById("priceTable");
    const status = document.getElementById("apiStatus");

    status.textContent = "Fetching market prices...";

    table.innerHTML =
        "<tr><td colspan='7'>Please wait...</td></tr>";

    try {

        const response = await fetch(API_URL);

        const result = await response.json();

        if (!response.ok || !result.success) {
            throw new Error(
                result.details ||
                result.message ||
                "Market API failed"
            );
        }

        if (!Array.isArray(result.data)) {
            throw new Error("Invalid market data format");
        }

        marketPrices = result.data;

        status.textContent =
            "Connected successfully | " +
            marketPrices.length +
            " records received";

        filterPrices();

    } catch (error) {

        console.error("Market API Error:", error);

        status.textContent =
            "Unable to connect to market price server.";

        table.innerHTML =
            "<tr><td colspan='7'>Unable to load market prices.</td></tr>";

        document.getElementById("noResults").textContent =
            "Error: " + error.message;

        updateSummary([]);
    }
}


// Display market prices
function displayPrices(data) {

    const table = document.getElementById("priceTable");
    const noResults = document.getElementById("noResults");

    table.innerHTML = "";

    if (data.length === 0) {

        noResults.textContent = "No market records found.";

        updateSummary([]);

        return;
    }

    noResults.textContent = "";

    data.forEach(item => {

        const row = document.createElement("tr");

        // Corrected arrival date field: item.date
        const values = [
            item.commodity,
            item.market,
            item.min_price,
            item.max_price,
            item.modal_price,
            "Per Quintal",
            item.date
        ];

        values.forEach((value, index) => {

            const cell = document.createElement("td");

            if (
                value === null ||
                value === undefined ||
                value === ""
            ) {

                cell.textContent = "-";

            } else if (index >= 2 && index <= 4) {

                const amount = Number(value);

                cell.textContent = Number.isFinite(amount)
                    ? "₹" + amount.toLocaleString("en-IN")
                    : "-";

            } else if (index === 6) {

                // Format arrival date
                const date = new Date(value + "T00:00:00");

                cell.textContent = Number.isNaN(date.getTime())
                    ? value
                    : date.toLocaleDateString("en-IN");

            } else {

                cell.textContent = value;

            }

            row.appendChild(cell);

        });

        table.appendChild(row);

    });

    updateSummary(data);
}


// Update summary cards
function updateSummary(data) {

    const crops = new Set(
        data.map(item => item.commodity).filter(Boolean)
    );

    const markets = new Set(
        data.map(item => item.market).filter(Boolean)
    );

    const prices = data
        .map(item => Number(item.modal_price))
        .filter(price => Number.isFinite(price));

    const highest = prices.length > 0
        ? Math.max(...prices)
        : 0;

    document.getElementById("totalCrops").textContent =
        crops.size;

    document.getElementById("totalMarkets").textContent =
        markets.size;

    document.getElementById("highestPrice").textContent =
        "₹" + highest.toLocaleString("en-IN");
}


// Search and filter
function filterPrices() {

    const cropSearch = document
        .getElementById("searchCrop")
        .value.trim()
        .toLowerCase();

    const marketSearch = document
        .getElementById("searchMarket")
        .value.trim()
        .toLowerCase();

    const filtered = marketPrices.filter(item => {

        const crop = String(
            item.commodity || ""
        ).toLowerCase();

        const market = String(
            item.market || ""
        ).toLowerCase();

        return crop.includes(cropSearch) &&
               market.includes(marketSearch);

    });

    displayPrices(filtered);
}


// Reset search
function resetFilters() {

    document.getElementById("searchCrop").value = "";

    document.getElementById("searchMarket").value = "";

    filterPrices();
}


// Load data when page opens
document.addEventListener("DOMContentLoaded", function() {

    loadMarketPrices();

});