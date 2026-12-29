
const filters = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".product-card");

filters.forEach(filter => {
  filter.addEventListener("click", () => {
    const category = filter.dataset.filter;

    filters.forEach(button => button.classList.remove("active"));
    filter.classList.add("active");

    cards.forEach(card => {
      const matches =
        category === "todos" ||
        card.dataset.category === category;

      card.classList.toggle("hidden", !matches);
    });
  });
});

// Menu mobile
const menuToggle = document.querySelector("#menuToggle");
const navigation = document.querySelector("#navigation");

menuToggle.addEventListener("click", () => {
  navigation.classList.toggle("open");
});

navigation.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
  });
});

// WhatsApp
// IMPORTANTE: substitua pelo número real da confeitaria.
const whatsappNumber = "5551999999999";

function openWhatsApp(message) {
  const url =
    `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  window.open(url, "_blank", "noopener,noreferrer");
}

document.querySelectorAll(".order-button").forEach(button => {
  button.addEventListener("click", () => {
    const product = button.dataset.product;

    openWhatsApp(
      `Olá! Conheci a Bom-Doce pelo site e gostaria de informações sobre ${product}.`
    );
  });
});

document.querySelector("#contactButton").addEventListener("click", event => {
  event.preventDefault();

  openWhatsApp(
    "Olá! Conheci a Bom-Doce pelo site e gostaria de fazer uma encomenda."
  );
});

