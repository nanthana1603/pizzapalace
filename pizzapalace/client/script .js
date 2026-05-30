// Global variable to securely hold the expected OTP code
let generatedOTP = null;

// ==========================================
// 1. "SEND OTP" BUTTON LOGIC
// ==========================================
document.getElementById("sendOtpBtn").addEventListener("click", function(event) {
    event.preventDefault(); // Stop any accidental form submissions
    
    const emailValue = document.getElementById("emailInput").value.trim();
    
    if (emailValue === "") {
        alert("Please enter your email address first.");
        return;
    }

    // Hardcoding your test OTP from the screenshot.
    // (When your backend server is fully ready, replace this string with your server response data)
    generatedOTP = "953409"; 
    
    console.log("Mock OTP generated dynamically:", generatedOTP);
    alert("OTP sent successfully to " + emailValue);
});


// ==========================================
// 2. "VERIFY & LOGIN" BUTTON LOGIC
// ==========================================
document.getElementById("verifyBtn").addEventListener("click", function(event) {
    event.preventDefault(); // 🔑 CRITICAL: Prevents Vite/Live-Server from refreshing the window object!

    // Grab what the user typed into the input box right at this millisecond
    const userEnteredOTP = document.getElementById("otpInput").value.trim();

    // Debugging verification values clearly in your console
    console.log("--- Verification Check ---");
    console.log("User Typed Value:", userEnteredOTP, "| Type:", typeof userEnteredOTP);
    console.log("Target Server Value:", generatedOTP, "| Type:", typeof generatedOTP);

    // Check if the user left the box blank
    if (userEnteredOTP === "") {
        alert("Please enter the OTP");
        return;
    }

    // Exact string comparison matching
    if (userEnteredOTP === generatedOTP) {
        alert("Login Successful!");
        
        // Securely routes to home.html sitting in your root client folder
        window.location.href = "home.html"; 
    } else {
        alert("Invalid OTP. Please try again.");
    }
});