// Predefined users
const users = [
  { email: "user1@example.com", password: "12345" },
  { email: "user2@example.com", password: "password" }
];

function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const user = users.find(u => u.email === email);

  if (!user) {
    alert("User not found ❌");
  } else if (user.password !== password) {
    alert("Wrong password ❌");
  } else {
    alert("Login successful ✅");
  }
}