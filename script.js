e
document.getElementById("darkModeBtn").addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

const hoverText = document.getElementById("hoverText");
hoverText.addEventListener("mouseover", () => {
  hoverText.textContent = "You hovered over me! 🎉";
});
hoverText.addEventListener("mouseout", () => {
  hoverText.textContent = "Hover over me!";
});


let count = 0;
document.getElementById("counterBtn").addEventListener("click", () => {
  count++;
  document.getElementById("counter").textContent = count;
});

document.querySelectorAll(".faq-toggle").forEach(button => {
  button.addEventListener("click", () => {
    const answer = button.nextElementSibling;
    answer.style.display = answer.style.display === "block" ? "none" : "block";
  });
});

document.getElementById("signupForm").addEventListener("submit", (event) => {
  event.preventDefault(); 
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const message = document.getElementById("formMessage");


  message.textContent = "";
  message.className = "";


  if (name === "") {
    message.textContent = "❌ Name is required.";
    message.classList.add("error");
  } else if (!/^[\w.-]+@[\w.-]+\.\w+$/.test(email)) {
    message.textContent = "❌ Please enter a valid email.";
    message.classList.add("error");
  } else if (password.length < 6) {
    message.textContent = "❌ Password must be at least 6 characters.";
    message.classList.add("error");
  } else {
    message.textContent = "✅ Form submitted successfully!";
    message.classList.add("success");
  }
});
