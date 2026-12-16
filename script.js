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
      // The merchant code remains visible so customers can select it manually.
      button.textContent = "Select code above";
    }
    window.setTimeout(() => { button.textContent = "Copy code"; }, 2200);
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
  document.getElementById("form-note").textContent = "Opening your email app with the order details. If it does not open, email megabucks2027@gmail.com and include your name, delivery email, payment network and transaction ID.";
  document.querySelector("#order-form .submit-btn").textContent = "Opening email app…";
  window.location.href = `mailto:${ORDER_EMAIL}?subject=${subject}&body=${body}`;
});
