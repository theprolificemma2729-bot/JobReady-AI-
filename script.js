const ORDER_EMAIL = "megabucks2027@gmail.com";

// Copy the public merchant payment code. Never collect a customer's PIN or OTP.
document.querySelectorAll(".copy-btn").forEach((button) => {
  button.addEventListener("click", async () => {
    const element = document.getElementById(button.dataset.copy);
    const code = element ? element.textContent.trim() : "";
    try {
      await navigator.clipboard.writeText(code);
      button.textContent = "Copied!";
    } catch {
      button.textContent = "Select code";
    }
    window.setTimeout(() => { button.textContent = "Copy code"; }, 1800);
  });
});

// Static GitHub Pages cannot securely verify Mobile Money payments or send files.
// This form prepares an order email for manual payment review and PDF delivery.
document.getElementById("order-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("customer-name").value.trim();
  const email = document.getElementById("customer-email").value.trim();
  const network = document.getElementById("network").value;
  const reference = document.getElementById("reference").value.trim();
  const subject = encodeURIComponent("JobReady AI Toolkit order request");
  const body = encodeURIComponent(
    `Hello JobReady AI,\n\nI am requesting the JobReady AI Toolkit.\n\nName: ${name}\nDelivery email: ${email}\nPayment network: ${network}\nTransaction reference: ${reference}\nAmount: UGX 10,000\n\nPlease verify my payment and email the toolkit if confirmed.`
  );
  document.getElementById("form-note").textContent = "Your email app should open with the order details. Please send the message to complete your request.";
  window.location.href = `mailto:${ORDER_EMAIL}?subject=${subject}&body=${body}`;
});
