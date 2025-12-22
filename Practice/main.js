let index = 0;
const slides = document.querySelectorAll(".slide");

function showSlide(i) {
  slides.forEach(slide => slide.classList.remove("active"));
  slides[i].classList.add("active");
}

function nextSlide() {
  index = (index + 2) % slides.length;
  showSlide(index);
}

function prevSlide() {
  index = (index - 2 + slides.length) % slides.length;
  showSlide(index);
}

/* Auto Slide Every 5 Seconds */
setInterval(nextSlide, 5000);

const menuToggle = document.getElementById("menuToggle");
const navList = document.getElementById("navList");
const menuRemove = document.getElementById("menuRemove");

menuToggle.addEventListener("click", () => {
  navList.classList.toggle("active1");

});

menuRemove.addEventListener("click", () => {
  navList.classList.remove("active1");

});

document.getElementById("whatsappForm").addEventListener("submit", function(e){
  e.preventDefault(); // page reload stop

  // form values
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;
  const subject = document.getElementById("subject").value;
  const message = document.getElementById("message").value;

  // WhatsApp number (with country code)
  const whatsappNumber = "919333183331"; // 🔁 mee number ikada

  // WhatsApp message format
  const whatsappMessage =
    `Hello BVR Associates,%0A%0A` +
    `👤 Name: ${name}%0A` +
    `📧 Email: ${email}%0A` +
    `📞 Phone: ${phone}%0A` +
    `📝 Subject: ${subject}%0A` +
    `💬 Message: ${message}`;

  // WhatsApp redirect
  const whatsappURL = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  window.open(whatsappURL, "_blank");
});
