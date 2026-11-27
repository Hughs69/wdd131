const products = [
    {
        id: "fc-1888",
        name: "Flux Capacitor"
    },
    {
        id: "fc-2050",
        name: "Power Laces"
    },
    {
        id: "fs-1987",
        name: "Time Circuits"
    },
    {
        id: "ac-2000",
        name: "Low Voltage Reactor"
    },
    {
        id: "jj-1969",
        name: "Warp Equalizer"
    }
];

const productSelect = document.querySelector("#product");

products.forEach((product) => {
    const option = document.createElement("option");

    option.value = product.id;
    option.textContent = product.name;

    productSelect.appendChild(option);
});

// Mark a valid form submission so the confirmation page
// only counts an actual submission once.
const reviewForm = document.querySelector("#review-form");

reviewForm.addEventListener("submit", () => {
    sessionStorage.setItem("reviewSubmitted", "true");
});