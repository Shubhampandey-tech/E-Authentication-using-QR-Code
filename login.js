// Object to store user credentials
let userDatabase = {
    '2k23.cscys2311038@gmail.com': { password: 'rishi@123', redirect: 'rishi.html' },
    '2k23.cscys2311841@gmail.com': { password: 'shubham@123', redirect: 'shubham.html' },
    '2k23.cscys2310867@gmail.com': { password: 'shubh@123', redirect: 'shubh.html' },
    '2k23.cscys2310697@gmail.com': { password: 'shriya@123', redirect: 'shriya.html' },
    '2k23.cscys.2312542@gmail.com': { password: 'poonam@123', redirect: 'poonam.html' }
};

// Function to generate a random OTP and display it as a QR code
function generateOTP() {
    const otp = Math.floor(100000 + Math.random() * 900000).toString(); // 6-digit random OTP
    const qrcodeContainer = document.getElementById('qrcode');
    if (qrcodeContainer) {
        qrcodeContainer.innerHTML = ""; // Clear any existing QR code
        new QRCode(qrcodeContainer, otp);
    }
    return otp;
}

// Store OTP for verification
let generatedOtp = generateOTP();

// Function to validate login credentials
function validateLogin(event) {
    // Prevent the default form submission
    event.preventDefault();

    // Get values from the input fields
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const enteredOtp = document.getElementById("otp") ? document.getElementById("otp").value : null;

    // Check if the user exists in the database
    if (userDatabase[username] && userDatabase[username].password === password) {
        // Validate OTP if applicable
        if (enteredOtp !== generatedOtp) {
            alert("Invalid OTP. Please try again.");
            generatedOtp = generateOTP(); // Regenerate OTP if invalid
            return;
        }

        // Redirect to the user's specific page
        window.location.href = userDatabase[username].redirect;
    } else {
        // Display an error message if the credentials are incorrect
        alert("Invalid username or password, or database not found. Please try again.");
    }
}

// Function to handle new user signup
function handleSignup(event) {
    // Prevent the default form submission
    event.preventDefault();

    // Get values from the signup form
    const email = document.getElementById("signup-email").value;
    const password = document.getElementById("signup-password").value;
    const redirectPage = document.getElementById("signup-redirect").value;

    // Check if the email is already registered
    if (userDatabase[email]) {
        alert("This email is already registered. Please log in.");
        return;
    }

    // Add new user to the database
    userDatabase[email] = { password: password, redirect: redirectPage };

    alert("Signup successful! You can now log in.");

    // Optionally, clear the signup form
    document.getElementById("signupForm").reset();
}

// Event listeners for login and signup forms
if (document.getElementById("loginForm")) {
    document.getElementById("loginForm").addEventListener("submit", validateLogin);
}

if (document.getElementById("signupForm")) {
    document.getElementById("signupForm").addEventListener("submit", handleSignup);
}

// Regenerate OTP when needed (for demonstration purposes, you might trigger this elsewhere)
if (document.getElementById("regenerateOtpButton")) {
    document.getElementById("regenerateOtpButton").addEventListener("click", () => {
        generatedOtp = generateOTP();
        alert("A new OTP has been generated.");
    });
}
