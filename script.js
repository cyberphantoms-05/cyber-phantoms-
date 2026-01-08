function verifyUser() {
  const check = document.getElementById("verifyCheck");
  const msg = document.getElementById("msg");

  if (check.checked) {
    msg.textContent = "Verified!";
    setTimeout(() => {
      window.location.href = "welcome.html";
    }, 700);
  } else {
    msg.textContent = "Please verify first";
  }
}

function goDashboard() {
  window.location.href = "dashboard.html";
}
