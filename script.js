const form = document.getElementById("contactForm");
const thankYou = document.getElementById("thankYouMessage");

form.addEventListener("submit", function(e) {
  e.preventDefault(); // Prevent page reload

  fetch(form.action, {
    method: "POST",
    body: new FormData(form),
    headers: { 'Accept': 'application/json' }
  })
  .then(response => {
    if (response.ok) {
      // Add the .show class to fade in the thank-you message
      thankYou.classList.add("show");

      // Remove the .show class after 5 seconds to fade out
      setTimeout(() => {
        thankYou.classList.remove("show");
      }, 5000);

      // Reset the form fields
      form.reset();
    } else {
      alert("Oops! Something went wrong. Please try again.");
    }
  })
  .catch(() => {
    alert("Network error. Please try again later.");
  });
});

// Theme toggle
function toggleTheme() {
  document.body.classList.toggle("light-theme");
}





