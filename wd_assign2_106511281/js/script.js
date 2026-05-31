/* =====================================
RECOMMENDATION SYSTEM
===================================== */

function getRecommendation() {

    ```
    const diet = document.getElementById("diet").value;
    const budget = document.getElementById("budget").value;
    const purpose = document.getElementById("purpose").value;
    
    let recommendation = "";
    
    if (diet === "halal") {
        recommendation = "Cinar's Kebabs";
    }
    else if (diet === "vegan") {
        recommendation = "DOC Mornington";
    }
    else if (purpose === "business") {
        recommendation = "The Rocks Mornington";
    }
    else if (purpose === "date") {
        recommendation = "Assaggini Wine Bar & Restaurant";
    }
    else if (purpose === "family" && budget === "high") {
        recommendation = "The Royal Hotel Mornington";
    }
    else {
        recommendation = "Dava Hotel";
    }
    
    document.getElementById("recommendationText").innerHTML =
        "We recommend: <strong>" + recommendation + "</strong>";
    
    localStorage.setItem("recommendedRestaurant", recommendation);
    
    document.getElementById("reserveLink").style.display = "inline-block";
    ```
    
    }
    
    /* =====================================
    PAGE SETUP
    ===================================== */
    
    document.addEventListener("DOMContentLoaded", function () {
    
    ```
    const registerForm =
        document.getElementById("registerForm");
    
    if (registerForm) {
        registerForm.addEventListener("submit", validateRegister);
    }
    
    const reservationForm =
        document.getElementById("reservationForm");
    
    if (reservationForm) {
        reservationForm.addEventListener("submit", validateReservation);
    }
    ```
    
    });
    
    /* =====================================
    REGISTRATION VALIDATION
    ===================================== */
    
    function validateRegister(event) {
    
    ```
    let errors = [];
    
    const username =
        document.getElementById("username").value.trim();
    
    const email =
        document.getElementById("email").value.trim();
    
    const phone =
        document.getElementById("phone").value.trim();
    
    const password =
        document.getElementById("password").value;
    
    const confirmPassword =
        document.getElementById("confirmPassword").value;
    
    const gender =
        document.querySelector('input[name="gender"]:checked');
    
    if (username.length < 5 ||
        !/^[A-Za-z0-9_]+$/.test(username)) {
    
        errors.push(
            "Username must be at least 5 characters and contain only letters, numbers and underscores."
        );
    }
    
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errors.push("Enter a valid email address.");
    }
    
    if (!/^[0-9]{8,15}$/.test(phone)) {
        errors.push("Phone number must contain 8 to 15 digits.");
    }
    
    if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{10,}$/.test(password)) {
        errors.push(
            "Password must contain 10 characters, uppercase, lowercase, number and special character."
        );
    }
    
    if (password !== confirmPassword) {
        errors.push("Passwords do not match.");
    }
    
    if (!gender) {
        errors.push("Please select a gender.");
    }
    
    if (errors.length > 0) {
    
        event.preventDefault();
    
        document.getElementById("registerErrors").innerHTML =
            errors.join("<br>");
    }
    ```
    
    }
    
    /* =====================================
    DEPOSIT UPDATE
    ===================================== */
    
    function updateDeposit() {
    
    ```
    const restaurant =
        document.getElementById("restaurant");
    
    const deposit =
        restaurant.options[restaurant.selectedIndex]
        .getAttribute("data-deposit");
    
    document.getElementById("deposit").value =
        deposit ? "$" + deposit : "";
    ```
    
    }
    
    /* =====================================
    PAYMENT DISPLAY
    ===================================== */
    
    function togglePaymentFields() {
    
    ```
    const paymentMethod =
        document.getElementById("paymentMethod").value;
    
    document.getElementById("voucherSection").style.display =
        paymentMethod === "voucher" ? "block" : "none";
    
    document.getElementById("cardSection").style.display =
        paymentMethod === "online" ? "block" : "none";
    ```
    
    }
    
    /* =====================================
    COPY EMAIL
    ===================================== */
    
    function copyEmail() {
    
    ```
    const email =
        document.getElementById("email").value;
    
    const billingEmail =
        document.getElementById("billingEmail");
    
    if (document.getElementById("sameEmail").checked) {
        billingEmail.value = email;
    }
    else {
        billingEmail.value = "";
    }
    ```
    
    }
    
    /* =====================================
    RESERVATION VALIDATION
    ===================================== */
    
    function validateReservation(event) {
    
    ```
    let errors = [];
    
    const email =
        document.getElementById("email").value.trim();
    
    const phone =
        document.getElementById("phone").value.trim();
    
    const restaurant =
        document.getElementById("restaurant").value;
    
    const date =
        document.getElementById("reservationDate").value;
    
    const people =
        document.getElementById("people").value;
    
    const payment =
        document.getElementById("paymentMethod").value;
    
    const card =
        document.getElementById("cardNumber").value.trim();
    
    const today =
        new Date().toISOString().split("T")[0];
    
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errors.push("Enter a valid email address.");
    }
    
    if (phone.length < 10) {
        errors.push("Phone number must contain at least 10 digits.");
    }
    
    if (restaurant === "") {
        errors.push("Please select a restaurant.");
    }
    
    if (date < today) {
        errors.push("Reservation date cannot be in the past.");
    }
    
    if (people <= 0) {
        errors.push("Number of people must be greater than 0.");
    }
    
    if (payment === "online") {
    
        if (card.length !== 15 && card.length !== 16) {
            errors.push("Credit card must be 15 or 16 digits.");
        }
    }
    
    if (errors.length > 0) {
    
        event.preventDefault();
    
        document.getElementById("reservationErrors").innerHTML =
            errors.join("<br>");
    }
    ```
    
    }
    
    /* =====================================
    BILL CALCULATOR
    ===================================== */
    
    function calculateBill() {
    
    ```
    const restaurant =
        document.getElementById("billRestaurant").value;
    
    const people =
        document.getElementById("groupSize").value;
    
    if (restaurant === "" || people === "") {
    
        document.getElementById("billResult").innerHTML =
            "Please complete all fields.";
    
        return;
    }
    
    const total =
        parseFloat(restaurant) * parseInt(people);
    
    document.getElementById("billResult").innerHTML =
        "Estimated total cost: $" + total.toFixed(2);
    ```
    
    }
    