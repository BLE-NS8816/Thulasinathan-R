const products = [
  {
    id: 1,
    title: "Wireless Headphones",
    category: "electronics",
    price: 299.99,
    description: "Premium noise-cancelling wireless headphones with 30-hour battery life",
    image: "https://images.unsplash.com/photo-1580894732444-8ecded7900cd"
  },
  {
    id: 2,
    title: "Smart Watch",
    category: "electronics",
    price: 249.99,
    description: "Fitness tracking smartwatch with heart rate monitor and GPS",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
  },
  {
    id: 3,
    title: "Laptop Backpack",
    category: "accessories",
    price: 79.99,
    description: "Durable water-resistant backpack with padded laptop compartment",
    image: "https://images.unsplash.com/photo-1500048993953-d23a436266cf"
  },
  {
    id: 4,
    title: "Portable Speaker",
    category: "electronics",
    price: 129.99,
    description: "Waterproof Bluetooth speaker with 360-degree sound",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552"
  }
];

// ==== INDEX PAGE ====
const grid = document.getElementById('product-grid');
const filters = document.querySelectorAll('.filter');
const cartCount = document.getElementById('cart-count');
const viewCart = document.getElementById('view-cart');

if (grid) {
  loadProducts();

  filters.forEach(btn => {
    btn.addEventListener('click', () => {
      filters.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      loadProducts(btn.dataset.category);
    });
  });

  function loadProducts(category = 'all') {
    grid.innerHTML = '';
    const filtered = category === 'all' ? products : products.filter(p => p.category === category);

    filtered.forEach(product => {
      const card = document.createElement('div');
      card.classList.add('product-card');
      card.innerHTML = `
        <img src="${product.image}" alt="${product.title}">
        <div class="card-content">
          <p class="category">${product.category}</p>
          <h3 class="title">${product.title}</h3>
          <p class="description">${product.description}</p>
          <p class="price">$${product.price.toFixed(2)}</p>
          <button class="add-btn" data-id="${product.id}">Add to Cart</button>
        </div>
      `;
      grid.appendChild(card);
    });

    document.querySelectorAll('.add-btn').forEach(btn => {
      btn.addEventListener('click', e => {
        const id = e.target.dataset.id;
        addToCart(id);
        window.location.href = 'cart.html'; // Redirect to cart page
      });
    });
  }

  function addToCart(id) {
    const product = products.find(p => p.id == id);
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.push(product);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
  }

  function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    if (cartCount) cartCount.textContent = cart.length;
  }

  updateCartCount();
}

// ==== CART PAGE ====
const cartContainer = document.getElementById('cart-container');

if (cartContainer) {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];

  if (cart.length === 0) {
    cartContainer.innerHTML = "<p>Your cart is empty.</p>";
  } else {
    let total = 0;
    cart.forEach((item, index) => {
      total += item.price;
      const div = document.createElement('div');
      div.classList.add('cart-item');
      div.innerHTML = `
        <img src="${item.image}" alt="${item.title}">
        <h4>${item.title}</h4>
        <p>$${item.price.toFixed(2)}</p>
        <button class="remove-btn" data-index="${index}">Remove</button>
      `;
      cartContainer.appendChild(div);
    });

    const totalDiv = document.createElement('div');
    totalDiv.classList.add('total');
    totalDiv.textContent = `Total: $${total.toFixed(2)}`;
    cartContainer.appendChild(totalDiv);

    document.querySelectorAll('.remove-btn').forEach(btn => {
      btn.addEventListener('click', e => {
        const index = e.target.dataset.index;
        removeFromCart(index);
      });
    });
  }

  function removeFromCart(index) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    window.location.reload();
  }
}
