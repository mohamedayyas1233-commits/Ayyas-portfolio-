// Smooth scroll to section
function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

// Example: Alert on form submission
document.querySelector("form").addEventListener("submit", function(event) {
  event.preventDefault();
  alert("Message sent successfully!");
});