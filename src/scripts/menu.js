const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

if (hamburger && navLinks) {
  const setMenuOpen = (isOpen) => {
    // Toggle the 'expanded' class to show or hide the menu
    navLinks.classList.toggle("expanded", isOpen);

    // Toggle the 'active' class for the hamburger icon
    hamburger.classList.toggle("active", isOpen);
    hamburger.setAttribute("aria-expanded", String(isOpen));
    const { labelOpen, labelClose } = hamburger.dataset;
    hamburger.setAttribute("aria-label", isOpen ? labelClose : labelOpen);
  };

  hamburger.addEventListener("click", () => {
    setMenuOpen(!navLinks.classList.contains("expanded"));
  });

  // In-page links don't reload the page, so close the menu when one is chosen
  navLinks.addEventListener("click", (event) => {
    if (event.target.closest("a")) setMenuOpen(false);
  });
}
