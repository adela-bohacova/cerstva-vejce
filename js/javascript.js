
// zafixovani hlavicky
window.addEventListener("scroll", function () {
  const navbar = document.getElementById("header");
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// cookies
function hideCookieBanner() {
  document.getElementById('cookie-banner').style.display = 'none';
  localStorage.setItem('cookieConsent', 'true');
}

window.addEventListener('DOMContentLoaded', () => {
  if (localStorage.getItem('cookieConsent') === 'true') {
    document.getElementById('cookie-banner').style.display = 'none';
  }
});