function makePayment() {
  return new Promise(
    (resolve, reject) => {
    let success = false;

    setTimeout(() => {
      if (success) {
        resolve("Payment Successful 💰");
      } else {
        reject("Payment Failed ❌");
      }
    }, 2000);
    
  });
}

makePayment()
  .then((message) => {
    console.log(message);
  })
  .catch((error) => {
    console.log(error);
  });
