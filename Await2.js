async function loadUsers() {
  try {
    let res = await fetch("https://jsonplaceholder.typicode.com/users");
    let users = await res.json();

    users.forEach(user => {
      console.log(user.name);
    });
  } catch (err) {
    console.log("API Error");
  }
}

loadUsers();
