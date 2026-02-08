 const navbar = document.getElementById("navbar");

  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileMenu = document.getElementById("mobileMenu");
  const closeMobileMenu = document.getElementById("closeMobileMenu");

  const mobileTravelBtn = document.getElementById("mobileTravelBtn");
  const mobileTravelMenu = document.getElementById("mobileTravelMenu");
  const mobileTravelIcon = document.getElementById("mobileTravelIcon");


  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navbar.classList.add("bg-gray-600", "shadow-lg");
    } else {
      navbar.classList.remove("bg-gray-600", "shadow-lg");
    }
  });


  const megaBtn = document.getElementById("megaBtn");
  const megaMenu = document.getElementById("megaMenu");
  const megaIcon = document.getElementById("megaIcon");

  megaBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    megaMenu.classList.toggle("hidden");
    megaIcon.classList.toggle("rotate-180");
  });

 
  document.addEventListener("click", () => {
    megaMenu.classList.add("hidden");
    megaIcon.classList.remove("rotate-180");
  });


  megaMenu.addEventListener("click", (e) => {
    e.stopPropagation();
  });


   mobileMenuBtn.addEventListener("click", () => {
    mobileMenu.classList.remove("hidden");
  });

  closeMobileMenu.addEventListener("click", () => {
    mobileMenu.classList.add("hidden");
  });

  mobileTravelBtn.addEventListener("click", () => {
    mobileTravelMenu.classList.toggle("hidden");
    mobileTravelIcon.classList.toggle("rotate-180");
  });