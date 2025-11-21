function validateForm() {
    let isValid = true;

    let name = document.getElementById("name");
    let email = document.getElementById("email");
    let password = document.getElementById("password");

    let nameError = document.getElementById("nameError");
    let emailError = document.getElementById("emailError");
    let passwordError = document.getElementById("passwordError");
    let successMessage = document.getElementById("successMessage");

    successMessage.innerHTML = "";
    nameError.innerHTML = "";
    emailError.innerHTML = "";
    passwordError.innerHTML = "";

    name.classList.remove("invalid", "valid");
    email.classList.remove("invalid", "valid");
    password.classList.remove("invalid", "valid");

    // Name Validation
    if (name.value.trim() === "") {
      nameError.innerHTML = "Name is required";
      name.classList.add("invalid");
      isValid = false;
    } else {
      name.classList.add("valid");
    }

    // Email Validation
    let emailPattern = /^[a-zA-Z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$/;
    if (email.value.trim() === "") {
      emailError.innerHTML = "Email is required";
      email.classList.add("invalid");
      isValid = false;
    } else if (!emailPattern.test(email.value)) {
      emailError.innerHTML = "Enter a valid email address";
      email.classList.add("invalid");
      isValid = false;
    } else {
      email.classList.add("valid");
    }

    // Password Validation
    if (password.value.trim() === "") {
      passwordError.innerHTML = "Password is required";
      password.classList.add("invalid");
      isValid = false;
    } else if (password.value.length < 6) {
      passwordError.innerHTML = "Password must be at least 6 characters";
      password.classList.add("invalid");
      isValid = false;
    } else {
      password.classList.add("valid");
    }

    // Final Result
    if (isValid) {
      successMessage.innerHTML = "Form submitted successfully!";
    }

    return false; // stop reloading page (you can change to true if submitting to backend)
  }