const service = document.getElementById("service");
const rooms = document.getElementById("rooms");
const total = document.getElementById("total");

function calculatePrice() {
  let price = Number(service.value);

  let numberOfRooms = Number(rooms.value);

  let finalPrice = price * numberOfRooms;

  total.textContent = "Total Price: $" + finalPrice;
}

service.addEventListener("change", calculatePrice);

rooms.addEventListener("input", calculatePrice);

// Calculate the initial price when the page loads
calculatePrice();
