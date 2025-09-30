
  let currentCategory = 'all';

  window.filterProducts = function(category) {
    const products = document.querySelectorAll('.product-card');
    const buttons = document.querySelectorAll('.filter-btn');

    currentCategory = category;

    // Ubah gaya tombol aktif
    buttons.forEach(btn => {
      if (btn.dataset.category === category) {
        btn.classList.remove('bg-gray-100', 'hover:bg-green-100');
        btn.classList.add('bg-green-600', 'text-white');
      } else {
        btn.classList.remove('bg-green-600', 'text-white');
        btn.classList.add('bg-gray-100', 'hover:bg-green-100');
      }
    });

    // Filter produk
    products.forEach(product => {
      const cat = product.dataset.category;
      if (category === 'all' || cat === category) {
        product.classList.remove('hidden');
      } else {
        product.classList.add('hidden');
      }
    });
  };

  window.searchProducts = function() {
    const input = document.getElementById('searchInput').value.toLowerCase();
    const products = document.querySelectorAll('.product-card');
    products.forEach(product => {
      const text = product.innerText.toLowerCase();
      if (text.includes(input) && (currentCategory === 'all' || product.dataset.category === currentCategory)) {
        product.classList.remove('hidden');
      } else {
        product.classList.add('hidden');
      }
    });
  };

  let cartItemCount = 0;

  function addToCart(productName) {
    cartItemCount++;
    const cartCountEl = document.getElementById('cart-count');
    cartCountEl.textContent = cartItemCount;
    cartCountEl.classList.remove('hidden');
  }

  document.addEventListener('DOMContentLoaded', () => {
    const count = localStorage.getItem('cartCount') || 0;
    updateCartUI(parseInt(count));
  });

  // Fungsi saat Add to Cart diklik
  function addToCart(productName) {
    let count = parseInt(localStorage.getItem('cartCount')) || 0;
    count++;
    localStorage.setItem('cartCount', count);
    updateCartUI(count);
  }

  // Fungsi update tampilan cart count
  function updateCartUI(count) {
    const cartCount = document.getElementById('cart-count');
    if (count > 0) {
      cartCount.classList.remove('hidden');
      cartCount.textContent = count;
    } else {
      cartCount.classList.add('hidden');
    }
  }

  function updateCartUI(count) {
    const cartCount = document.getElementById('cart-count');
    if (cartCount) {
      if (count > 0) {
        cartCount.classList.remove('hidden');
        cartCount.textContent = count;
      } else {
        cartCount.classList.add('hidden');
      }
    }
  }

  function clearCart() {
    localStorage.setItem('cartCount', 0);
    updateCartUI(0);
    alert('Cart cleared!');
  }

  document.addEventListener('DOMContentLoaded', () => {
    const count = parseInt(localStorage.getItem('cartCount')) || 0;
    updateCartUI(count);
  });

  function updateCartUI(count) {
    const cartCount = document.getElementById('cart-count');
    if (cartCount) {
      if (count > 0) {
        cartCount.classList.remove('hidden');
        cartCount.textContent = count;
      } else {
        cartCount.classList.add('hidden');
      }
    }
  }

  function getCartCount() {
    return parseInt(localStorage.getItem('cartCount')) || 0;
  }

  function setCartCount(count) {
    localStorage.setItem('cartCount', count);
    updateCartUI(count);
  }

  document.addEventListener('DOMContentLoaded', () => {
    updateCartUI(getCartCount());
  });

  function clearCart() {
    localStorage.setItem('cartCount', 0);
    updateCartUI(0);
  }

  document.addEventListener('DOMContentLoaded', () => {
  // Inisialisasi ulang cart count
  updateCartUI(getCartCount());

  // Fungsi select all checkbox
  const selectAllCheckbox = document.getElementById("selectAll");
  if (selectAllCheckbox) {
    selectAllCheckbox.addEventListener("change", function () {
      const itemCheckboxes = document.querySelectorAll(".item-checkbox");
      itemCheckboxes.forEach(checkbox => {
        checkbox.checked = selectAllCheckbox.checked;
      });
    });
  }
});

document.addEventListener("DOMContentLoaded", () => {
  // Tombol tambah
  document.querySelectorAll(".quantity-increase").forEach(button => {
    button.addEventListener("click", () => {
      const quantitySpan = button.parentElement.querySelector(".quantity-value");
      let quantity = parseInt(quantitySpan.textContent);
      quantity++;
      quantitySpan.textContent = quantity;
    });
  });

  // Tombol kurang
  document.querySelectorAll(".quantity-decrease").forEach(button => {
    button.addEventListener("click", () => {
      const quantitySpan = button.parentElement.querySelector(".quantity-value");
      let quantity = parseInt(quantitySpan.textContent);
      if (quantity > 1) {
        quantity--;
        quantitySpan.textContent = quantity;
      }
    });
  });
});

function getCartCount() {
    return parseInt(localStorage.getItem('cartCount')) || 0;
  }

  function setCartCount(count) {
    localStorage.setItem('cartCount', count);
    updateCartUI(count);
  }

  function updateCartUI(count) {
    const cartCount = document.getElementById('cart-count');
    if (cartCount) {
      if (count > 0) {
        cartCount.classList.remove('hidden');
        cartCount.textContent = count;
      } else {
        cartCount.classList.add('hidden');
      }
    }
  }

  function addToCart(productName) {
    let count = getCartCount();
    count++;
    setCartCount(count);
  }

  document.addEventListener('DOMContentLoaded', () => {
    updateCartUI(getCartCount());
  });

  const relatedContainer = document.getElementById("related-products");

    const relatedProducts = Object.entries(products)
      .filter(([key, p]) => p.category === product.category && key !== id)
      .slice(0, 4); // Batas maksimal 4 produk

    relatedProducts.forEach(([relId, rel]) => {
      const card = document.createElement("div");
      card.className = "border rounded-lg p-4 text-center bg-white shadow hover:shadow-md transition";
      card.innerHTML = `
        <a href="product-detail.html?id=${relId}">
          <img src="${rel.image}" alt="${rel.name}" class="mx-auto mb-2 h-24 object-contain">
          <p class="font-semibold">${rel.name}</p>
          <p class="text-red-600 font-bold text-sm">Rp. ${rel.price.toLocaleString("id-ID")},00</p>
        </a>
        <button onclick="addToCart('${rel.name}')" class="mt-2 bg-green-600 hover:bg-green-700 transition-colors text-white w-full py-1 rounded text-sm">
          Add to Cart
        </button>
      `;
      relatedContainer.appendChild(card);
    });

    const allProducts = [
    { id: "v1", name: "Tomato", category: "vegetables", price: 10000, image: "../Gambar/Best Selling Product/tomato.png" },
    { id: "v2", name: "Cucumber", category: "vegetables", price: 6000, image: "../Gambar/Best Selling Product/cucumber.png" },
    { id: "v3", name: "Carrot", category: "vegetables", price: 10000, image: "../Gambar/Best Selling Product/carrot.png" },
    { id: "v4", name: "Red Chili", category: "vegetables", price: 30000, image: "../Gambar/Best Selling Product/red-chili.png" },
    { id: "v5", name: "Paprika", category: "vegetables", price: 40000, image: "../Gambar/Best Selling Product/paprika.png" },
    { id: "v6", name: "Potato", category: "vegetables", price: 12000, image: "../Gambar/Best Selling Product/potato.png" },
    { id: "v7", name: "Shallot", category: "vegetables", price: 25000, image: "../Gambar/Best Selling Product/shallot.png" },
    { id: "v8", name: "Eggplant", category: "vegetables", price: 8000, image: "../Gambar/Best Selling Product/eggplant.png" },
    { id: "v9", name: "Garlic", category: "vegetables", price: 25000, image: "../Gambar/Best Selling Product/garlic.png" },
    { id: "v10", name: "Green Bean", category: "vegetables", price: 12000, image: "../Gambar/Best Selling Product/green-bean.png" },
    { id: "v11", name: "Choy Sum", category: "vegetables", price: 5000, image: "../Gambar/Best Selling Product/choy-sum.png" },
    { id: "v12", name: "Napa Cabbage", category: "vegetables", price: 6000, image: "../Gambar/Best Selling Product/napa-cabbage.png" },
    { id: "v13", name: "Bird's Eye Chili", category: "vegetables", price: 40000, image: "../Gambar/Best Selling Product/birds-eye-chili.png" }
  ];

  const itemsPerPage = 10;
  let currentPage = 1;

  function renderProducts(page) {
    const start = (page - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const pagedProducts = allProducts.slice(start, end);

    const grid = document.getElementById("productGrid");
    grid.innerHTML = "";

    pagedProducts.forEach(prod => {
      grid.innerHTML += `
        <div class="border rounded-lg p-4 text-center transition transform hover:scale-105 hover:shadow-md bg-white">
          <a href="product-detail.html?id=${prod.id}">
            <img src="${prod.image}" alt="${prod.name}" class="mx-auto mb-2 h-24 object-contain">
            <p class="font-semibold">${prod.name}</p>
            <p class="text-red-600 font-bold text-sm">Rp. ${prod.price.toLocaleString("id-ID")},00</p>
          </a>
          <button onclick="addToCart('${prod.name}')" class="mt-2 bg-green-600 hover:bg-green-700 transition-colors text-white w-full py-1 rounded text-sm">
            Add to Cart
          </button>
        </div>
      `;
    });

    updatePaginationButtons();
  }

  function updatePaginationButtons() {
    const totalPages = Math.ceil(allProducts.length / itemsPerPage);
    const container = document.getElementById("paginationButtons");
    container.innerHTML = "";

    for (let i = 1; i <= totalPages; i++) {
      const btn = document.createElement("button");
      btn.textContent = i;
      btn.className = `px-3 py-1 border rounded ${i === currentPage ? 'bg-green-600 text-white' : 'hover:bg-green-100'}`;
      btn.onclick = () => {
        currentPage = i;
        renderProducts(currentPage);
      };
      container.appendChild(btn);
    }

    document.getElementById("prevPage").disabled = currentPage === 1;
    document.getElementById("nextPage").disabled = currentPage === totalPages;
  }

  document.getElementById("prevPage").onclick = () => {
    if (currentPage > 1) {
      currentPage--;
      renderProducts(currentPage);
    }
  };

  document.getElementById("nextPage").onclick = () => {
    if (currentPage < Math.ceil(allProducts.length / itemsPerPage)) {
      currentPage++;
      renderProducts(currentPage);
    }
  };

  // Inisialisasi saat halaman dimuat
  document.addEventListener("DOMContentLoaded", () => {
    renderProducts(currentPage);
  });

  function showTab(tab) {
    const tabs = ['fruits', 'vegetables', 'meat', 'dairy'];
    tabs.forEach(category => {
      document.getElementById(`tab-${category}`).classList.add('hidden');
    });
    document.getElementById(`tab-${tab}`).classList.remove('hidden');
  }

  // Default show 'fruits'
  document.addEventListener('DOMContentLoaded', () => {
    showTab('fruits');
  });

  function showTab(tab) {
    const tabs = ['fruits', 'vegetables', 'meat', 'dairy'];

    tabs.forEach(category => {
      // Sembunyikan semua konten produk
      document.getElementById(`tab-${category}`).classList.add('hidden');

      // Reset semua tombol tab
      const btn = document.getElementById(`btn-${category}`);
      btn.classList.remove('text-green-600', 'border-b-2', 'border-green-600');
      btn.classList.add('hover:text-green-600');
    });

    // Tampilkan tab yang dipilih
    document.getElementById(`tab-${tab}`).classList.remove('hidden');

    // Highlight tab yang aktif
    const activeBtn = document.getElementById(`btn-${tab}`);
    activeBtn.classList.add('text-green-600', 'border-b-2', 'border-green-600');
    activeBtn.classList.remove('hover:text-green-600');
  }

  // Tampilkan default tab saat halaman dibuka
  document.addEventListener('DOMContentLoaded', () => {
    showTab('fruits');
  });

function validateLogin(event) {
    event.preventDefault(); // mencegah reload form

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();
    const errorMsg = document.getElementById("loginError");

    // Contoh username dan password yang benar
    if (username === "admin" && password === "123456") {
      errorMsg.classList.add("hidden");
      window.location.href = "index.html"; // Arahkan ke halaman index
    } else {
      errorMsg.classList.remove("hidden");
    }

    return false; // tetap mencegah submit default

    
  }
  document.addEventListener("DOMContentLoaded", () => {
    const buyButton = document.querySelector("button.bg-green-600.text-white.w-full");
    const modal = document.getElementById("deliveryModal");

    buyButton.addEventListener("click", (e) => {
      e.preventDefault();
      modal.classList.remove("hidden");
    });
  });

  document.addEventListener("DOMContentLoaded", () => {
    const buyBtn = document.querySelector('button.bg-green-600.text-white.w-full'); // tombol Buy
    const modal = document.getElementById("deliveryModal");

    buyBtn.addEventListener("click", (e) => {
      e.preventDefault(); // mencegah submit form (jika ada)
      modal.classList.remove("hidden");
    });

    // Bisa tambahkan logika saat opsi diklik
    document.getElementById("btnKurir").onclick = () => {
      alert("Kamu memilih: Diantar Kurir");
      closeModal();
    };

    document.getElementById("btnPickup").onclick = () => {
      alert("Kamu memilih: Pick Up");
      closeModal();
    };
  });

  function closeModal() {
    document.getElementById("deliveryModal").classList.add("hidden");
  }

  const buyBtn = document.getElementById("buyBtn");
  const modal = document.getElementById("deliveryModal");

  buyBtn.addEventListener("click", function (e) {
    e.preventDefault();
    modal.classList.remove("hidden");
  });

  document.getElementById("btnKurir").addEventListener("click", () => {
    alert("Kamu memilih layanan: Diantar Kurir");
    closeModal();
  });

  document.getElementById("btnPickup").addEventListener("click", () => {
    alert("Kamu memilih layanan: Pick Up");
    closeModal();
  });

  function closeModal() {
    modal.classList.add("hidden");
  }
  