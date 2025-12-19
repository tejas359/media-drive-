function login() {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const msg = document.getElementById("msg");

    if (email === "" || password === "") {
        msg.style.color = "red";
        msg.innerText = "Please fill all fields";
    } else {
        msg.style.color = "green";
        msg.innerText = "Login successful!";
    }
}
document.querySelector("button").addEventListener("click", login);