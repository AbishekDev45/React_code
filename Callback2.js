function uploadFile(callback) {
  console.log("Uploading file...");

  setTimeout(() => {
    console.log("File uploaded successfully!");
    callback();
  }, 3000);
}

function showSuccess() {
  console.log("User notified: Upload Complete ✅");
}

uploadFile(showSuccess);
