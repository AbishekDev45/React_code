function trackOrder() {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve("Order Out for Delivery 🚚");
    }, 3000);
  });
}

trackOrder().then(status => console.log(status));
