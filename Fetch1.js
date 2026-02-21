// Fetching data from a fake API
async function getUserData() {
    try {
        console.log("Fetching data...");
        
        // Fetch data from the server
        let response = await fetch('https://jsonplaceholder.typicode.com/users/1');
        
        // Convert response to JSON format
        let data = await response.json();
        
        console.log("User Name: " + data.name);
    } catch (error) {
        console.log("Error while fetching data: " + error);
    }
}

getUserData();