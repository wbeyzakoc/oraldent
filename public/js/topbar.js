const topbar = document.getElementById("topbar");
const menuToggle = document.getElementById("menuToggle");

// Butona tıklayınca topbar aç/kapat
menuToggle.addEventListener("click", () => {
    topbar.classList.toggle("hidden");
});
