
function toggleMenu() {
    const nav = document.getElementById("navMenu");
    nav.classList.toggle("show");
}

function sendWhatsApp() {
    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;
    const message = document.getElementById("message").value;

    // 👉 OWNER WHATSAPP NUMBER (with country code)
    const ownerNumber = "919003600092"; // CHANGE THIS

    const whatsappMessage =
        `Hello, I am ${name}%0A` +
        `Phone: ${phone}%0A` +
        `Message: ${message}`;

    const whatsappURL =
        `https://wa.me/${ownerNumber}?text=${whatsappMessage}`;

    window.open(whatsappURL, "_blank");
}



document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    document.getElementById("formStatus").innerText =
        "Thank you! We will contact you soon.";
    this.reset();
});
