function login(username, password) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (username === "admin" && password === "1234") {
        resolve("Login Successful");
      } else {
        reject("Invalid Credentials");
      }
    }, 2000);
  });
}

login("admin", "12344")
  .then(msg => console.log(msg))
  .catch(err => console.log(err));
