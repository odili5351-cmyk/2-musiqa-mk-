
"use strict";

// MOBIL MENYU
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
  const opened = nav.classList.toggle("open");

  menuToggle.textContent = opened ? "✕" : "☰";
  menuToggle.setAttribute("aria-expanded", String(opened));
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.textContent = "☰";
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// YO'NALISHLARNI FILTRLASH
const filterButtons = document.querySelectorAll(".filter");
const directionCards = document.querySelectorAll(".direction-card");

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(item => {
      item.classList.remove("active");
    });

    button.classList.add("active");

    const category = button.dataset.filter;

    directionCards.forEach(card => {
      const visible =
        category === "all" ||
        card.dataset.category === category;

      card.hidden = !visible;
    });
  });
});

// YUQORIGA QAYTISH
const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {
  topBtn.classList.toggle("show", window.scrollY > 400);
});

topBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

// GALEREYA RASMLARINI KATTALASHTIRISH
const galleryImages = document.querySelectorAll(".gallery-grid img");

galleryImages.forEach(img => {
  img.addEventListener("click", () => {
    const overlay = document.createElement("div");

    overlay.style.cssText = `
      position:fixed;
      inset:0;
      z-index:3000;
      background:rgba(0,0,0,.95);
      display:flex;
      justify-content:center;
      align-items:center;
      padding:20px;
      cursor:zoom-out;
    `;

    const picture = document.createElement("img");
    picture.src = img.src;
    picture.alt = img.alt;

    picture.style.cssText = `
      max-width:95%;
      max-height:90vh;
      object-fit:contain;
      border-radius:5px;
    `;

    overlay.appendChild(picture);
    document.body.appendChild(overlay);

    const close = () => {
      overlay.remove();
      document.removeEventListener("keydown", escapeClose);
    };

    const escapeClose = event => {
      if (event.key === "Escape") close();
    };

    overlay.addEventListener("click", close);
    document.addEventListener("keydown", escapeClose);
  });
});

// ALOQA FORMASI
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", event => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const interest = document.getElementById("interest").value;

  if (!name || !phone || !interest) {
    formMessage.textContent =
      "Iltimos, barcha majburiy maydonlarni to'ldiring.";

    formMessage.style.color = "#b3261e";
    return;
  }

  const phonePattern = /^\+?[\d\s()-]{9,20}$/;

  if (!phonePattern.test(phone)) {
    formMessage.textContent =
      "Telefon raqamini to'g'ri kiriting.";

    formMessage.style.color = "#b3261e";
    return;
  }

  formMessage.textContent =
    "Ma'lumotlaringiz tekshirildi. Haqiqiy yuborish uchun server yoki Telegram integratsiyasi kerak.";

  formMessage.style.color = "#247a50";
});

// FOOTER YILI
document.getElementById("year").textContent =
  new Date().getFullYear();

// RASM YUKLANMAGANDA XABARLI O'RINBOSAR
document.querySelectorAll("img").forEach(img => {
  img.addEventListener("error", () => {
    img.classList.add("image-error");
    img.alt = "Rasm vaqtincha yuklanmadi: " + img.alt;
  });
});
