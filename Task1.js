function checkBalance() {
  return new Promise(resolve => {
    setTimeout(() => resolve(5000), 1000);
  });
}

function withdraw(balance, amount) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (amount > balance) {
        reject("Insufficient Balance");
      } else {
        resolve(balance - amount);
      }
    }, 1000);
  });
}

async function atmProcess(amount) {
  try {
    let balance = await checkBalance();
    console.log("Current Balance:", balance);

    let remaining = await withdraw(balance, amount);
    console.log("Withdrawal Successful");
    console.log("Remaining Balance:", remaining);
  } catch (err) {
    console.log(err);
  }
}

atmProcess(3000);
