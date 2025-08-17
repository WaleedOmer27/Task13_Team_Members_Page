//Modal
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modal-img");
const modalName = document.getElementById("modal-name");
const modalRole = document.getElementById("modal-role");
const modalBio = document.getElementById("modal-bio");
const closeBtn = document.querySelector(".close");

document.querySelectorAll(".person").forEach(person => {
  person.addEventListener("click", () => {
    modalImg.src = person.querySelector("img.pfp").src;
    modalName.textContent = person.dataset.name;
    modalRole.textContent = person.dataset.role;
    modalBio.textContent = person.dataset.bio;
    modal.classList.remove("hidden");
  });
});

closeBtn.addEventListener("click", () => {
  modal.classList.add("hidden");
});

window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.add("hidden");
  }
});


// Hamburger Toggle
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");
hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});


// Dark/Light Mode Toggle
const toggleBtn = document.getElementById("theme-toggle");
const root = document.documentElement;

if (localStorage.getItem("theme") === "dark") {
  root.classList.add("dark");
  toggleBtn.textContent = "☀️";
}

toggleBtn.addEventListener("click", () => {
  root.classList.toggle("dark");
  if (root.classList.contains("dark")) {
    toggleBtn.textContent = "☀️"; // Sun for light mode
    localStorage.setItem("theme", "dark");
  } else {
    toggleBtn.textContent = "🌙"; // Moon for dark mode
    localStorage.setItem("theme", "light");
  }
});


//Team Member Filtering
const filterButtons = document.querySelectorAll(".filter-btn");
const persons = document.querySelectorAll(".person");

filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    // Remove active class from all buttons
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.getAttribute("data-filter");

    persons.forEach(person => {
      const category = person.getAttribute("data-category");
      if (filter === "all" || filter === category) {
        person.style.display = "block";
        person.classList.add("aos-animate"); // re-trigger fade effect
      } else {
        person.style.display = "none";
        person.classList.remove("aos-animate");
      }
    });
  });
});
