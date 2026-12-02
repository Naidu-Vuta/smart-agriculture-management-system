

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


function showMessage(moduleName) {
    alert(moduleName + " module will be developed soon!");
}

console.log("Smart Agriculture Dashboard Loaded Successfully!");