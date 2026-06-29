const sampleProducts = [
  {
    id: 1,
    title: "PlayStation 5",
    price: "R$ 3.999,00",
    category: "HARDWARE",
    emoji: "🎮"
  },
  {
    id: 2,
    title: "Xbox Series X",
    price: "R$ 3.799,00",
    category: "HARDWARE",
    emoji: "🕹️"
  },
  {
    id: 3,
    title: "Headset Gamer RGB",
    price: "R$ 499,00",
    category: "ACCESSORIES",
    emoji: "🎧"
  },
  {
    id: 4,
    title: "God of War Ragnarök",
    price: "R$ 299,00",
    category: "GAMES",
    emoji: "⚔️"
  },
  {
    id: 5,
    title: "Teclado Mecânico",
    price: "R$ 899,00",
    category: "ACCESSORIES",
    emoji: "⌨️"
  },
  {
    id: 6,
    title: "Mouse Gamer Pro",
    price: "R$ 349,00",
    category: "ACCESSORIES",
    emoji: "🖱️"
  }
];

function renderProducts() {
  const productsGrid = document.getElementById('productsGrid');
  if (!productsGrid) return;

  productsGrid.innerHTML = sampleProducts.map(product => `
    <div class="product-card">
      <div class="product-image">${product.emoji}</div>
      <div class="product-info">
        <span class="product-category">${product.category}</span>
        <h3 class="product-title">${product.title}</h3>
        <p class="product-price">${product.price}</p>
        <button class="btn btn-primary" style="width: 100%;">Adicionar ao Carrinho</button>
      </div>
    </div>
  `).join('');
}

function initThemeToggle() {
  const themeToggle = document.getElementById('themeToggle');
  if (!themeToggle) return;

  const savedTheme = localStorage.getItem('theme') || 'dark';
  if (savedTheme === 'light') {
    document.body.classList.add('light-theme');
  }

  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light-theme');
    const isLight = document.body.classList.contains('light-theme');
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  initThemeToggle();
});
