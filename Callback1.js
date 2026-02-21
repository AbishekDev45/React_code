function orderFood(callback) {
  console.log("Food is being prepared...");

  setTimeout(() => {
    console.log("Food is ready!");
    callback();
  }, 3000);
}

function eatFood() {
  console.log("Eating food 😋");
}

orderFood(eatFood);
