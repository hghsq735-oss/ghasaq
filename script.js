const form = document.getElementById("form");
const statusText = document.getElementById("status");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  const name = document.getElementById("name").value;
  statusText.textContent = "شكراً، " + name + ". تم إرسال رسالتك.";
  form.reset();
});