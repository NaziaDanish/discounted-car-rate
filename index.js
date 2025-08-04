let cars = [
  {
    name: "Toyota Corolla",
    price: 25000,
    discountPercent: 10
  },
  {
    name: "Honda Civic",
    price: 28000,
    discountPercent: 12
  },
  {
    name: "Suzuki Swift",
    price: 15000,
    discountPercent: 8
  },
  {
    name: "Kia Sportage",
    price: 35000,
    discountPercent: 15
  },
  {
    name: "Hyundai Tucson",
    price: 33000,
    discountPercent: 14
  }
];

function showDiscountByIndex(index) {
  let car = cars[index];  // car object mil gaya
  let discountAmount = car.price * (car.discountPercent / 100);
  let finalPrice = car.price - discountAmount;

  alert(`Car: ${car.name}
Discount: ${car.discountPercent}%
You Save: $${discountAmount}
Final Price: $${finalPrice}`);
}
