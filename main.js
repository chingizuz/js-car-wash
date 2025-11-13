const carwashesDiv = document.querySelector(".carwashes");
const form = document.querySelector(".filterform");
const inputs = document.querySelectorAll(".input");

// Create carwash card
const createCarwashCard = ({ name, price, open, close }) => {
    const category = price; // map price to category

    const box = document.createElement("div");
    box.className = `carwash ${category}`;

    // Icon span
    const icon = document.createElement("span");
    icon.className = `icon ${category}`;

    // Name
    const h2 = document.createElement("h2");
    h2.className = "name";
    h2.textContent = name;

    // Price
    const pPrice = document.createElement("p");
    pPrice.className = `price ${category}`;
    pPrice.textContent = price;

    // Working hours
    const pTime = document.createElement("div");
    pTime.className = "time";
    pTime.textContent = (open === 0 && close === 0)
        ? "Open 24 hours"
        : `Working hours: ${open} - ${close}`;

    box.append(icon, h2, pPrice, pTime);
    return box;
};


// Render carwashes
const printCarwashes = (database) => {
    carwashesDiv.innerHTML = "";
    database.forEach(carwash => carwashesDiv.appendChild(createCarwashCard(carwash)));
};

// Initial render
printCarwashes(carWashes);

// Filter form
form.addEventListener("submit", (e) => {
    e.preventDefault();
    const selectedCategories = Array.from(inputs)
        .filter(i => i.checked)
        .map(i => i.value);

    const filtered = selectedCategories.length === 0
        ? carWashes
        : carWashes.filter(c => selectedCategories.includes(c.price));

    printCarwashes(filtered);
});
