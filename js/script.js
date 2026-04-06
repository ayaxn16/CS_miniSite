const welcomeBtn = document.getElementById("welcomeBtn");
const welcomeMessage = document.getElementById("welcomeMessage");

if (welcomeBtn && welcomeMessage) {
  welcomeBtn.addEventListener("click", function () {
    welcomeMessage.textContent = "Hey! I'm Mohammed - CS student at SCSU and future cybersecurity pro. Thanks for stopping by!";
  });
}