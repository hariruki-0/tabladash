// PAGE TRANSITION
document.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", function(e) {
        if (this.href.includes(".html")) {
            e.preventDefault();
            document.querySelector(".page-transition").classList.add("active");

            setTimeout(() => {
                window.location = this.href;
            }, 500);
        }
    });
});

// READ MORE
document.querySelectorAll(".read-more").forEach(btn => {
    btn.addEventListener("click", () => {
        const card = btn.parentElement;
        card.classList.toggle("active");
        btn.textContent = card.classList.contains("active") ? "show less" : "read more";
    });
});

