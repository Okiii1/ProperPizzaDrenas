// Filtrimi i produkteve dhe kategorive
const filterBtns = document.querySelectorAll(".filter-btn");
const menuItems = document.querySelectorAll(".pizza-card, .menu-category");

// Vendosim si default që vetëm "Pizza" është aktive
filterBtns.forEach(btn => {
  if (btn.dataset.category === "pizza") {
    btn.classList.add("active");
  } else {
    btn.classList.remove("active");
  }
});

// Shfaq vetëm artikujt me kategori "pizza" në fillim
menuItems.forEach(item => {
  if (item.dataset.category === "pizza") {
    item.style.display = "block";
  } else {
    item.style.display = "none";
  }
});

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    // Hiq aktivin nga të gjithë butonat
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const category = btn.dataset.category;

    menuItems.forEach(item => {
      if (item.dataset.category === category) {
        item.style.display = "block";
      } else {
        item.style.display = "none";
      }
    });
  });
});

// Butoni "Back to Top"
const backToTopBtn = document.getElementById('back-to-top');

// Shfaq butonin kur scroll > 300px
window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    backToTopBtn.style.display = 'block';
  } else {
    backToTopBtn.style.display = 'none';
  }
});

// Kur klikohet, scroll gradual në fillim
backToTopBtn.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});
