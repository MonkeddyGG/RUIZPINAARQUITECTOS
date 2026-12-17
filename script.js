document.addEventListener("DOMContentLoaded", () => {
    // Año automático en el footer
    const yearEl = document.getElementById("year");
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    // Header sticky con cambio de fondo
    const header = document.getElementById("header");
    window.addEventListener("scroll", () => {
        header.classList.toggle("scrolled", window.scrollY > 40);
    });

    // Menú móvil
    const navToggle = document.getElementById("nav-toggle");
    const navMenu = document.getElementById("nav-menu");
    const navLinks = document.querySelectorAll(".nav-link");

    navToggle.addEventListener("click", () => {
        navMenu.classList.toggle("open");
        const icon = navToggle.querySelector("i");
        icon.classList.toggle("fa-bars");
        icon.classList.toggle("fa-xmark");
    });

    navLinks.forEach((link) => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("open");
            const icon = navToggle.querySelector("i");
            icon.classList.add("fa-bars");
            icon.classList.remove("fa-xmark");
        });
    });

    // Filtro de galería
    const filterButtons = document.querySelectorAll(".filter-btn");
    const galleryItems = document.querySelectorAll(".gallery-item");

    filterButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            filterButtons.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");

            const filter = btn.dataset.filter;
            galleryItems.forEach((item) => {
                const match = filter === "all" || item.dataset.category === filter;
                item.classList.toggle("hide", !match);
            });
        });
    });

    // Lightbox para la galería
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightbox-img");
    const lightboxCaption = document.getElementById("lightbox-caption");
    const lightboxClose = document.getElementById("lightbox-close");

    galleryItems.forEach((item) => {
        item.addEventListener("click", () => {
            const img = item.querySelector("img");
            const title = item.querySelector("h4").textContent;
            lightboxImg.src = img.src;
            lightboxImg.alt = img.alt;
            lightboxCaption.textContent = title;
            lightbox.classList.add("open");
            lightbox.setAttribute("aria-hidden", "false");
        });
    });

    const closeLightbox = () => {
        lightbox.classList.remove("open");
        lightbox.setAttribute("aria-hidden", "true");
    };

    lightboxClose.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeLightbox();
    });

    // Formulario de cotización -> Envío directo a WhatsApp
    const quoteForm = document.getElementById("quote-form");
    const formFeedback = document.getElementById("form-feedback");

    quoteForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const nombre = document.getElementById("nombre").value.trim();
        const telefono = document.getElementById("telefono").value.trim();
        const correo = document.getElementById("correo").value.trim();
        const servicio = document.getElementById("servicio").value;
        const metros = document.getElementById("metros").value.trim() || "Por definir";
        const mensaje = document.getElementById("mensaje").value.trim();

        const texto = `Hola Ruíz Piña Arquitectos, quiero solicitar una cotización:
*Nombre:* ${nombre}
*Teléfono:* ${telefono}
*Correo:* ${correo}
*Servicio:* ${servicio}
*Superficie aprox.:* ${metros} m²
*Detalles:* ${mensaje}`;

        const url = `https://wa.me/526181233759?text=${encodeURIComponent(texto)}`;
        formFeedback.textContent = "Abriendo WhatsApp con los datos de tu cotización...";
        window.open(url, "_blank", "noopener,noreferrer");
        quoteForm.reset();
    });
});