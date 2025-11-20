// Object to store user credentials
let userDatabase = {
    '2k23.cscys2311038@gmail.com': { password: 'rishi@123', redirect: 'rishi.html' },
    '2k23.cscys2311841@gmail.com': { password: 'shubham@123', redirect: 'shubham.html' },
    '2k23.cscys2310867@gmail.com': { password: 'shubh@123', redirect: 'shubh.html' },
    '2k23.cscys2310697@gmail.com': { password: 'shriya@123', redirect: 'shriya.html' },
    '2k23.cscys.2312542@gmail.com': { password: 'poonam@123', redirect: 'poonam.html' }
};

// Function to handle new user signup
function handleSignup(event) {
    // Prevent the default form submission
    event.preventDefault();

    // Get values from the signup form
    const email = document.getElementById("signup-email").value;
    const password = document.getElementById("signup-password").value;
    const name = document.getElementById("signup-name").value;

    // Check if the email is already registered
    if (userDatabase[email]) {
        alert("This email is already registered. Please log in.");
        return;
    }

    // Add new user to the database with a default redirect page
    userDatabase[email] = { password: password, name: name, redirect: 'user_homepage.html' };

    alert("Signup successful! You can now log in.");

    // Optionally, clear the signup form
    document.getElementById("signupForm").reset();
}

// Function to validate login credentials
function validateLogin(event) {
    // Prevent the default form submission
    event.preventDefault();

    // Get values from the input fields
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    // Check if the user exists in the database
    if (userDatabase[username] && userDatabase[username].password === password) {
        const userInfo = userDatabase[username];

        // Check if additional information exists (new user case)
        if (userInfo.name) {
            alert(`Welcome, ${userInfo.name}! More information is not available.`);
        }

        // Redirect to the user's specific page (default page if no redirect exists)
        window.location.href = userInfo.redirect || 'default_page.html';
    } else {
        // Display an error message if the credentials are incorrect
        alert("Invalid username or password. Please try again.");
    }
}

// Event listeners for login and signup forms
if (document.getElementById("loginForm")) {
    document.getElementById("loginForm").addEventListener("submit", validateLogin);
}

if (document.getElementById("signupForm")) {
    document.getElementById("signupForm").addEventListener("submit", handleSignup);
}
