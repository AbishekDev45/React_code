async function getUser() {
  try {
    let response = await fetch("https://jsonplaceholder.typicode.com/users/1");
    let data = await response.json();
    console.log(data.name);
  } catch (error) {
    console.log("Error fetching data");
  }
}

getUser();
