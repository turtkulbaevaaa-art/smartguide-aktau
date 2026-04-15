function goRegister() {
  window.location.href = "register.html";
}

function goLogin() {
  window.location.href = "index.html";
}

function goApp() {
  document.body.classList.remove("auth-bg");
  document.getElementById("loginPage").style.display = "none";
  document.getElementById("app").classList.remove("hidden");
}

// PAGE SWITCH
function showPage(page) {
  document.querySelectorAll(".page").forEach(p => p.classList.add("hidden"));
  document.getElementById(page).classList.remove("hidden");
}

// AI CHAT
function sendAI() {
  let text = document.getElementById("msg").value;
  chat.innerHTML += "<p>Сен: " + text + "</p>";
  chat.innerHTML += "<p>AI: Бұл тарихи орын 👍</p>";
}