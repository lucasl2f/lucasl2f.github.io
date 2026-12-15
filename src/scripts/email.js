// The address is not written in the HTML. Links that point to "#email" get
// their mailto: target filled in here, which keeps it away from simple scrapers.
const encoded = "bHVjYXNsMmZAb3V0bG9vay5jb20=";

document.querySelectorAll('a[href="#email"]').forEach((link) => {
  link.setAttribute("href", `mailto:${window.atob(encoded)}`);
});
