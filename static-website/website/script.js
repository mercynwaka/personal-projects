// Button action
document.getElementById("learnMoreBtn").addEventListener("click", () => {
  alert("This website is static but you can make it dynamic with JavaScript!");
});

// Contact form action
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Thanks for your message! (This is a static demo)");
});
