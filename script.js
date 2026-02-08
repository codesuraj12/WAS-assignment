 const navbar = document.getElementById("navbar");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navbar.classList.add("bg-gray-600", "shadow-lg");
    } else {
      navbar.classList.remove("bg-gray-600", "shadow-lg");
    }
  });