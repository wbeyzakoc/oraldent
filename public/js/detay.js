
document.querySelectorAll(".detay-btn").forEach(btn => {
    btn.addEventListener("click", function () {
        let modalId = this.getAttribute("data-modal");
        document.getElementById(modalId).style.display = "block";
    });
});


document.querySelectorAll(".close").forEach(closeBtn => {
    closeBtn.addEventListener("click", function () {
        this.closest(".modal").style.display = "none";
    });
});


window.onclick = function (event) {
    if (event.target.classList.contains("modal")) {
        event.target.style.display = "none";
    }
}