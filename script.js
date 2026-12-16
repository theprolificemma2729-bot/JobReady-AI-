document.getElementById("order-form").addEventListener("submit", function (event) {
  event.preventDefault();
  const name = document.getElementById("customer-name").value.trim();
  const email = document.getElementById("customer-email").value.trim();
  const network = document.getElementById("network").value;
  const reference = document.getElementById("reference").value.trim();

  const subject = encodeURIComponent("JobReady AI Toolkit order");
  const body = encodeURIComponent(
    `Hello JobReady AI,\n\nI would like to order the JobReady AI Toolkit.\n\nName: ${name}\nDelivery email: ${email}\nPayment network: ${network}\nTransaction/reference ID: ${reference}\nAmount: UGX 10,000\n\nPlease confirm my order after checking the payment.`
  );
  window.location.href = `mailto:megabucks2027@gmail.com?subject=${subject}&body=${body}`;
});


// Copy the selected merchant code to the customer's clipboard.
document.querySelectorAll(".copy-button").forEach(function (button) {
  button.addEventListener("click", async function () {
    const target = document.getElementById(button.dataset.copyTarget);
    const code = target ? target.textContent.trim() : "";
    if (!code || code.startsWith("ADD-")) {
      button.textContent = "Add merchant code first";
      setTimeout(() => { button.textContent = "Copy code"; }, 2200);
      return;
    }
    try {
      await navigator.clipboard.writeText(code);
      button.textContent = "Copied!";
    } catch (error) {
      button.textContent = "Copy unavailable";
    }
    setTimeout(() => { button.textContent = "Copy code"; }, 2200);
  });
});
