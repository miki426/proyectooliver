document.addEventListener("DOMContentLoaded", () => {
    const sections = document.querySelectorAll("section");
    const btn = document.getElementById("btnExplorar");

    function activarSecciones() {
        sections.forEach(sec => {
            const top = sec.getBoundingClientRect().top;
            const screen = window.innerHeight;

            if (top < screen - 100) {
                sec.classList.add("active");
            }
        });
    }

    window.addEventListener("scroll", activarSecciones);
    activarSecciones();

    if (btn) {
        btn.addEventListener("click", () => {
            alert("Explora nuestras prendas disponibles 🛍️");
        });
    }
});