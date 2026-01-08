// Toggle mode clair/foncé
const toggleBtn = document.getElementById("toggle-theme");
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

// Animation simple : exemple de fade-in pour tous les produits au chargement
document.addEventListener("DOMContentLoaded", () => {
  const products = document.querySelectorAll(".product");
  products.forEach((product, index) => {
    product.style.opacity = 0;
    setTimeout(() => {
      product.style.transition = "opacity 0.5s ease, transform 0.5s ease";
      product.style.opacity = 1;
      product.style.transform = "translateY(0)";
    }, index * 150); // délai progressif pour effet en cascade
  });
});
