function upload() {
  const file = document.getElementById("fileInput").files[0];
  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", "YOUR_PRESET");

  fetch("https://api.cloudinary.com/v1_1/YOUR_CLOUD_NAME/upload", {
    method: "POST",
    body: formData
  })
  .then(res => res.json())
  .then(data => alert("Uploaded Successfully"));
}
