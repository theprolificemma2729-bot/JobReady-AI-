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
