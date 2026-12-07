
// CAROUSEL
const slides = document.querySelectorAll(".slide");
const dotsContainer = document.getElementById("dots");
let currentSlide = 0;
let carouselTimer;

slides.forEach((_, index) => {
  const dot = document.createElement("button");
  dot.className = "dot";
  dot.setAttribute("aria-label", `Slayd ${index + 1}`);
  dot.addEventListener("click", () => showSlide(index));
  dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll(".dot");

function showSlide(index) {
  slides[currentSlide].classList.remove("active");
  dots[currentSlide].classList.remove("active");

  currentSlide = (index + slides.length) % slides.length;

  slides[currentSlide].classList.add("active");
  dots[currentSlide].classList.add("active");
}

function startCarousel() {
  clearInterval(carouselTimer);
  carouselTimer = setInterval(() => {
    showSlide(currentSlide + 1);
  }, 5000);
}

document.getElementById("nextSlide").addEventListener("click", () => {
  showSlide(currentSlide + 1);
  startCarousel();
});

document.getElementById("prevSlide").addEventListener("click", () => {
  showSlide(currentSlide - 1);
  startCarousel();
});

showSlide(0);
startCarousel();

// DARK / LIGHT MODE
const themeToggle = document.getElementById("themeToggle");

if (localStorage.getItem("aviaTheme") === "dark") {
  document.body.classList.add("dark");
  themeToggle.textContent = "☀️";
}

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  const isDark = document.body.classList.contains("dark");
  themeToggle.textContent = isDark ? "☀️" : "🌙";

  localStorage.setItem("aviaTheme", isDark ? "dark" : "light");
});

// MOBILE MENU
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
  menuToggle.textContent = navLinks.classList.contains("open") ? "✕" : "☰";
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.textContent = "☰";
  });
});

// MODAL FUNCTIONS
function openModal(id) {
  document.getElementById(id).classList.add("show");
}

function closeModal(id) {
  document.getElementById(id).classList.remove("show");
}

document.getElementById("openRegister").addEventListener("click", () => {
  openModal("registerModal");
});

document.querySelectorAll("[data-close]").forEach(button => {
  button.addEventListener("click", () => {
    closeModal(button.dataset.close);
  });
});

document.querySelectorAll(".modal").forEach(modal => {
  modal.addEventListener("click", event => {
    if (event.target === modal) {
      modal.classList.remove("show");
    }
  });
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    document.querySelectorAll(".modal").forEach(modal => {
      modal.classList.remove("show");
    });
  }
});

// REGISTRATION
document.getElementById("registerForm").addEventListener("submit", event => {
  event.preventDefault();

  const user = {
    name: document.getElementById("regName").value.trim(),
    email: document.getElementById("regEmail").value.trim(),
    phone: document.getElementById("regPhone").value.trim()
  };

  const password = document.getElementById("regPassword").value;

  if (password.length < 6) {
    alert("Parol kamida 6 ta belgidan iborat bo‘lishi kerak!");
    return;
  }

  // Demo: foydalanuvchi ma'lumotlarini lokal saqlash.
  // Haqiqiy sayt uchun xavfsiz backend va autentifikatsiya kerak.
  localStorage.setItem("aviaUser", JSON.stringify(user));

  alert("Ro‘yxatdan muvaffaqiyatli o‘tdingiz, " + user.name + "!");
  event.target.reset();
  closeModal("registerModal");
});

// ORDER MODAL
const orderDate = document.getElementById("orderDate");
const today = new Date();
const localToday = new Date(
  today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

orderDate.min = localToday;
document.getElementById("travelDate").min = localToday;

document.querySelectorAll(".order-btn").forEach(button => {
  button.addEventListener("click", () => {
    document.getElementById("orderCountry").value =
      button.dataset.country;

    const savedUser = JSON.parse(localStorage.getItem("aviaUser") || "null");

    if (savedUser) {
      document.getElementById("orderName").value = savedUser.name;
      document.getElementById("orderPhone").value = savedUser.phone;
    }

    openModal("orderModal");
  });
});

// ORDER SUBMISSION
document.getElementById("orderForm").addEventListener("submit", event => {
  event.preventDefault();

  const order = {
    country: document.getElementById("orderCountry").value,
    name: document.getElementById("orderName").value.trim(),
    phone: document.getElementById("orderPhone").value.trim(),
    date: document.getElementById("orderDate").value,
    people: document.getElementById("orderPeople").value
  };

  const orders = JSON.parse(localStorage.getItem("aviaOrders") || "[]");
  orders.push({
    ...order,
    createdAt: new Date().toISOString()
  });

  localStorage.setItem("aviaOrders", JSON.stringify(orders));

  alert(
    "Buyurtmangiz qabul qilindi!\n" +
    "Davlat: " + order.country +
    "\nSayohatchilar: " + order.people +
    "\nSana: " + order.date +
    "\n\nBu demo buyurtma. Haqiqiy bron uchun operator bilan bog‘lanish kerak."
  );

  event.target.reset();
  closeModal("orderModal");
});

// SEARCH / FILTER
document.getElementById("searchButton").addEventListener("click", () => {
  const selectedCountry = document.getElementById("destinationSearch").value;
  const selectedDate = document.getElementById("travelDate").value;
  const people = document.getElementById("travelPeople").value;

  const cards = document.querySelectorAll(".package-card");
  let found = 0;

  cards.forEach(card => {
    const matches = !selectedCountry ||
      card.dataset.country === selectedCountry;

    card.style.display = matches ? "" : "none";

    if (matches) found++;
  });

  if (found === 0) {
    alert("Bu davlat uchun paket topilmadi.");
    return;
  }

  if (selectedDate && selectedDate < localToday) {
    alert("Iltimos, kelajakdagi sanani tanlang.");
    return;
  }

  document.getElementById("packages").scrollIntoView({
    behavior: "smooth"
  });

  if (selectedCountry) {
    alert(
      selectedCountry + " uchun " + found +
      " ta paket topildi.\nSayohatchilar: " + people +
      (selectedDate ? "\nSana: " + selectedDate : "")
    );
  }
});

// SEARCH SELECT CHANGE
document.getElementById("destinationSearch").addEventListener("change", () => {
  // Qidirish tugmasi bosilganda natijalar ko‘rsatiladi.
});

// ALL PACKAGES RESET
document.querySelector(".logo").addEventListener("click", () => {
  document.querySelectorAll(".package-card").forEach(card => {
    card.style.display = "";
  });
});
