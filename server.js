
function changePlan(type) {
  const prices = document.querySelectorAll(".price");

  prices.forEach(price => {
    const amount = price.dataset[
      type === "monthly" ? "month" : "year"
    ];

    price.innerHTML =
      `₹${amount} <small>/${type === "monthly" ? "month" : "year"}</small>`;
  });

  document.getElementById("monthly")
    .classList.toggle("active", type === "monthly");

  document.getElementById("yearly")
    .classList.toggle("active", type === "yearly");
}
