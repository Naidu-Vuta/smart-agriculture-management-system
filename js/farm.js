const farmForm = document.getElementById("farmForm");
const farmTableBody = document.getElementById("farmTableBody");
const farmMessage = document.getElementById("farmMessage");
const noRecords = document.getElementById("noRecords");

const totalIncomeEl = document.getElementById("totalIncome");
const totalExpenseEl = document.getElementById("totalExpense");
const netBalanceEl = document.getElementById("netBalance");

let farmRecords = JSON.parse(localStorage.getItem("farmRecords")) || [];

function saveRecords() {
    localStorage.setItem("farmRecords", JSON.stringify(farmRecords));
}

function formatMoney(amount) {
    return "₹" + Number(amount).toFixed(2);
}

function updateTotals() {
    let income = 0;
    let expense = 0;

    farmRecords.forEach(function (record) {
        if (record.type === "Income") {
            income += record.amount;
        } else {
            expense += record.amount;
        }
    });

    const balance = income - expense;

    totalIncomeEl.textContent = formatMoney(income);
    totalExpenseEl.textContent = formatMoney(expense);
    netBalanceEl.textContent = (balance < 0 ? "-" : "") + formatMoney(Math.abs(balance));
    netBalanceEl.style.color = balance < 0 ? "#c62828" : "#2e7d32";
}

function displayRecords() {
    farmTableBody.innerHTML = "";

    if (farmRecords.length === 0) {
        noRecords.style.display = "block";
        return;
    }

    noRecords.style.display = "none";

    farmRecords.forEach(function (record, index) {
        const row = document.createElement("tr");

        const values = [
            record.date,
            record.type,
            record.category,
            record.description || "-",
            formatMoney(record.amount)
        ];

        values.forEach(function (value, position) {
            const cell = document.createElement("td");
            cell.textContent = value;

            if (position === 1) {
                cell.className = record.type === "Income" ? "type-income" : "type-expense";
            }

            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.addEventListener("click", function () {
            deleteRecord(index);
        });

        actionCell.appendChild(deleteButton);
        row.appendChild(actionCell);
        farmTableBody.appendChild(row);
    });
}

function deleteRecord(index) {
    farmRecords.splice(index, 1);
    saveRecords();
    displayRecords();
    updateTotals();

    farmMessage.textContent = "Record deleted.";
    farmMessage.style.color = "#c62828";
}

farmForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const date = document.getElementById("recordDate").value;
    const type = document.getElementById("recordType").value;
    const category = document.getElementById("recordCategory").value;
    const description = document.getElementById("recordDescription").value.trim();
    const amount = parseFloat(document.getElementById("recordAmount").value);

    if (!date || !type || !category || isNaN(amount) || amount <= 0) {
        farmMessage.textContent = "Please fill all required fields with a valid amount.";
        farmMessage.style.color = "#c62828";
        return;
    }

    farmRecords.push({
        date: date,
        type: type,
        category: category,
        description: description,
        amount: amount
    });

    saveRecords();
    displayRecords();
    updateTotals();

    farmForm.reset();

    farmMessage.textContent = "Record saved successfully.";
    farmMessage.style.color = "#2e7d32";
});

displayRecords();
updateTotals();