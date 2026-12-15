const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

if (hamburger && navLinks) {
  hamburger.addEventListener("click", () => {
    // Toggle the 'expanded' class to show or hide the menu
    const isExpanded = navLinks.classList.toggle("expanded");

    // Toggle the 'active' class for the hamburger icon
    hamburger.classList.toggle("active", isExpanded);
    hamburger.setAttribute("aria-expanded", String(isExpanded));
  });
}
