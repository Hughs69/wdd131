const params = new URLSearchParams(window.location.search);

const productId = params.get("product");

const reviewMessage = document.querySelector("#review-message");
const reviewCounter = document.querySelector("#review-counter");

let reviewCount = Number(localStorage.getItem("reviewCount")) || 0;

const wasSubmitted = sessionStorage.getItem("reviewSubmitted") === "true";

if (productId && wasSubmitted) {
    reviewCount++;

    localStorage.setItem("reviewCount", reviewCount);

    sessionStorage.removeItem("reviewSubmitted");

    reviewMessage.textContent = "Thank you! Your product review has been submitted.";
} else {
    reviewMessage.textContent = "No new review was submitted.";
}

reviewCounter.textContent = reviewCount;