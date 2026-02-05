// Ticket prices
const ticketPrices = {
    Johannesburg: 120,
    Pretoria: 100,
    Polokwane: 150,
    Rustenburg: 110
};

let currentUser = null;
let booking = {};

// REGISTER
function register() {
    let users = JSON.parse(localStorage.getItem("users")) || [];

    let user = {
        name: regName.value,
        email: regEmail.value,
        password: regPassword.value
    };

    users.push(user);
    localStorage.setItem("users", JSON.stringify(users));

    alert("Registration successful!");
    showLogin();
}

// LOGIN
function login() {
    let users = JSON.parse(localStorage.getItem("users")) || [];

    currentUser = users.find(
        u => u.email === loginEmail.value && u.password === loginPassword.value
    );

    if (currentUser) {
        showPage("dashboardPage");
    } else {
        alert("Invalid login details");
    }
}

// SHOW PRICE
function showPrice() {
    let dest = destination.value;
    price.textContent = dest ? "Price: R" + ticketPrices[dest] : "";
}

// PROCEED TO PAYMENT
function goToPayment() {
    if (!destination.value || !travelDate.value || !travelTime.value) {
        alert("Please complete all booking details");
        return;
    }

    booking = {
        destination: destination.value,
        date: travelDate.value,
        time: travelTime.value,
        price: ticketPrices[destination.value]
    };

    showPage("paymentPage");
}

// CONFIRM PAYMENT
function confirmPayment() {
    showPage("receiptPage");

    receiptDetails.innerHTML = `
        <strong>Name:</strong> ${currentUser.name}<br>
        <strong>Destination:</strong> ${booking.destination}<br>
        <strong>Date:</strong> ${booking.date}<br>
        <strong>Time:</strong> ${booking.time}<br>
        <strong>Amount Paid:</strong> R${booking.price}<br>
        <strong>Status:</strong> Payment Successful
    `;
}

// NAVIGATION
function showLogin() {
    showPage("loginPage");
}

function logout() {
    currentUser = null;
    showPage("loginPage");
}

function showPage(pageId) {
    document.querySelectorAll(".container")
        .forEach(div => div.classList.add("hidden"));

    document.getElementById(pageId)
        .classList.remove("hidden");
}