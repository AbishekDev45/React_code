function calculateDataBill(gb) {
  return new Promise((resolve, reject) => {
    if (gb <= 0) reject("Invalid Data Usage");

    let bill = 0;

    if (gb <= 1) {
      bill = gb * 10;
    } else if (gb <= 3) {
      bill = 10 + ((gb - 1) * 20);
    } else {
      bill = 10 + (2 * 20) + ((gb - 3) * 50);
    }

    resolve("Total Data Bill: " + bill + " INR");
  });
}

calculateDataBill(0)
  .then(res => console.log(res))
  .catch(err => console.log(err));
