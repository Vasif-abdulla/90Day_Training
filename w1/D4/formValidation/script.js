document.getElementById("myForm").addEventListener("submit", function (e) {
    e.preventDefault();
  
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();
  
    let valid = true;
  

    document.getElementById("nameError").textContent = "";
    document.getElementById("emailError").textContent = "";
    document.getElementById("passwordError").textContent = "";
  

    if (name === "") {
      document.getElementById("nameError").textContent = "Name is required";
      valid = false;
    }
  

    if (!email.includes("@")) {
      document.getElementById("emailError").textContent = "Enter a valid email";
      valid = false;
    }

    if (password.length < 6) {
      document.getElementById("passwordError").textContent =
        "Password must be at least 6 characters";
      valid = false;
    }
  
    if (valid) {
      alert("Form submitted successfully!");
      document.getElementById("myForm").reset();
    }
  });
  