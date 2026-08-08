/* ==========================================================================
   FLIPKART SELLER & ADMIN PORTAL - JAVASCRIPT LOGIC & DATA SYNC
   ========================================================================== */

// Default seed products if localStorage is clean
const DEFAULT_SEED_PRODUCTS = [
  {
    id: "fk-mob-01",
    name: "Apple iPhone 15 Pro Max (256 GB) - Natural Titanium",
    category: "Mobiles",
    brand: "Apple",
    price: 134900,
    mrp: 159900,
    discount: 15,
    rating: 4.7,
    ratingCount: 24150,
    assured: true,
    image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&auto=format&fit=crop&q=80",
    isDealOfDay: true
  },
  {
    id: "fk-mob-02",
    name: "Samsung Galaxy S24 Ultra 5G (12GB RAM, 512GB Storage, Titanium Gray)",
    category: "Mobiles",
    brand: "Samsung",
    price: 129999,
    mrp: 144999,
    discount: 10,
    rating: 4.6,
    ratingCount: 18920,
    assured: true,
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=600&auto=format&fit=crop&q=80",
    isDealOfDay: true
  },
  {
    id: "fk-mob-03",
    name: "OnePlus 12 5G (Silky Black, 16GB RAM, 512GB Storage)",
    category: "Mobiles",
    brand: "OnePlus",
    price: 64999,
    mrp: 69999,
    discount: 7,
    rating: 4.5,
    ratingCount: 9430,
    assured: true,
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&auto=format&fit=crop&q=80",
    isDealOfDay: false
  },
  {
    id: "fk-elec-01",
    name: "Apple MacBook Air M3 (15.3-inch, 16GB Unified Memory, 512GB SSD) - Midnight",
    category: "Electronics",
    brand: "Apple",
    price: 144900,
    mrp: 154900,
    discount: 6,
    rating: 4.8,
    ratingCount: 5120,
    assured: true,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&auto=format&fit=crop&q=80",
    isDealOfDay: true
  },
  {
    id: "fk-elec-02",
    name: "Sony WH-1000XM5 Wireless Noise Cancelling Headphones (Black)",
    category: "Electronics",
    brand: "Sony",
    price: 26990,
    mrp: 34990,
    discount: 22,
    rating: 4.7,
    ratingCount: 14200,
    assured: true,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80",
    isDealOfDay: true
  },
  {
    id: "fk-fash-01",
    name: "Nike Air Force 1 '07 Leather Sneakers for Men (White/White)",
    category: "Fashion",
    brand: "Nike",
    price: 7495,
    mrp: 9695,
    discount: 22,
    rating: 4.6,
    ratingCount: 32100,
    assured: true,
    image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&auto=format&fit=crop&q=80",
    isDealOfDay: true
  }
];

// Default seed orders if localStorage is clean
const DEFAULT_SEED_ORDERS = [
  {
    id: "FK-89472910",
    customer: "Rahul Sharma",
    date: "2026-08-08",
    payment: "UPI (Google Pay)",
    amount: 134900,
    status: "Shipped"
  },
  {
    id: "FK-73921045",
    customer: "Priya Patel",
    date: "2026-08-07",
    payment: "Credit Card (HDFC)",
    amount: 26990,
    status: "Delivered"
  },
  {
    id: "FK-61298432",
    customer: "Amit Verma",
    date: "2026-08-07",
    payment: "Cash on Delivery",
    amount: 7495,
    status: "Packed"
  },
  {
    id: "FK-40192834",
    customer: "Sneha Reddy",
    date: "2026-08-06",
    payment: "Net Banking",
    amount: 144900,
    status: "Delivered"
  }
];

// Default seed customers
const DEFAULT_SEED_CUSTOMERS = [
  { name: "Rahul Sharma", email: "rahul.s@gmail.com", phone: "9876543210", location: "Bangalore, KA", ordersCount: 4 },
  { name: "Priya Patel", email: "priya.p@yahoo.com", phone: "9812345678", location: "Mumbai, MH", ordersCount: 2 },
  { name: "Amit Verma", email: "amit.v@outlook.com", phone: "9765432109", location: "Delhi, DL", ordersCount: 1 },
  { name: "Sneha Reddy", email: "sneha.r@gmail.com", phone: "9988776655", location: "Hyderabad, TS", ordersCount: 3 }
];

// State arrays
let adminProducts = [];
let adminOrders = [];

// Initialize on Load
document.addEventListener('DOMContentLoaded', () => {
  initStorage();
  loadData();
  renderAll();
});

function initStorage() {
  if (!localStorage.getItem('fk_products')) {
    localStorage.setItem('fk_products', JSON.stringify(DEFAULT_SEED_PRODUCTS));
  }
  if (!localStorage.getItem('fk_orders')) {
    localStorage.setItem('fk_orders', JSON.stringify(DEFAULT_SEED_ORDERS));
  }
}

function loadData() {
  adminProducts = JSON.parse(localStorage.getItem('fk_products') || '[]');
  adminOrders = JSON.parse(localStorage.getItem('fk_orders') || '[]');
}

function saveData() {
  localStorage.setItem('fk_products', JSON.stringify(adminProducts));
  localStorage.setItem('fk_orders', JSON.stringify(adminOrders));
}

function renderAll() {
  renderKPIs();
  renderRecentOrders();
  renderProductsTable();
  renderOrdersTable();
  renderCustomersTable();
}

// --- TAB SWITCHER ---
function switchTab(tabId, menuItemElem) {
  const tabs = document.querySelectorAll('.tab-panel');
  tabs.forEach(panel => panel.classList.remove('active'));

  const menuItems = document.querySelectorAll('.menu-item');
  menuItems.forEach(item => item.classList.remove('active'));

  const targetPanel = document.getElementById('tab' + tabId.charAt(0).toUpperCase() + tabId.slice(1));
  if (targetPanel) targetPanel.classList.add('active');
  if (menuItemElem) menuItemElem.classList.add('active');

  const titles = {
    dashboard: 'Dashboard Overview',
    products: 'Products Catalog Management',
    orders: 'Customer Orders Management',
    customers: 'Registered Customers Directory'
  };

  const titleElem = document.getElementById('activePageTitle');
  if (titleElem) titleElem.textContent = titles[tabId] || 'Dashboard Overview';
}

// --- KPI CALCULATIONS ---
function renderKPIs() {
  let totalRevenue = 0;
  adminOrders.forEach(o => {
    totalRevenue += o.amount;
  });

  const revElem = document.getElementById('kpiRevenue');
  const ordElem = document.getElementById('kpiOrders');
  const prdElem = document.getElementById('kpiProducts');
  const countElem = document.getElementById('adminProductCount');

  if (revElem) revElem.textContent = `₹${totalRevenue.toLocaleString('en-IN')}`;
  if (ordElem) ordElem.textContent = adminOrders.length;
  if (prdElem) prdElem.textContent = adminProducts.length;
  if (countElem) countElem.textContent = adminProducts.length;
}

// --- RECENT ORDERS (DASHBOARD TAB) ---
function renderRecentOrders() {
  const tbody = document.getElementById('recentOrdersTableBody');
  if (!tbody) return;

  const recent = adminOrders.slice(0, 5);
  tbody.innerHTML = recent.map(o => `
    <tr>
      <td style="font-weight:700; color:var(--fk-blue);">${o.id}</td>
      <td>${o.customer}</td>
      <td>${o.date}</td>
      <td>${o.payment}</td>
      <td style="font-weight:700;">₹${o.amount.toLocaleString('en-IN')}</td>
      <td><span class="status-pill ${o.status.toLowerCase()}">${o.status}</span></td>
    </tr>
  `).join('');
}

// --- PRODUCTS TABLE (PRODUCTS TAB) ---
function renderProductsTable() {
  const tbody = document.getElementById('adminProductsTableBody');
  if (!tbody) return;

  if (adminProducts.length === 0) {
    tbody.innerHTML = `<tr><td colspan="8" style="text-align:center; padding:2rem; color:var(--text-muted);">No products listed yet. Click "+ Add New Product" to add one!</td></tr>`;
    return;
  }

  tbody.innerHTML = adminProducts.map(p => `
    <tr>
      <td>
        <div class="product-cell">
          <div class="product-thumb-wrapper">
            <span class="img-lock-badge sm"><i class="fa-solid fa-lock"></i></span>
            <img src="${p.image}" alt="${p.name}">
          </div>
          <span class="product-title-text">${p.name}</span>
        </div>
      </td>
      <td>${p.category}</td>
      <td><strong>${p.brand}</strong></td>
      <td style="font-weight:800; color:var(--text-main);">₹${p.price.toLocaleString('en-IN')}</td>
      <td style="color:var(--text-muted); text-decoration:line-through;">₹${p.mrp.toLocaleString('en-IN')}</td>
      <td style="color:var(--fk-green); font-weight:700;">${p.discount}% OFF</td>
      <td>
        ${p.assured ? `<span class="status-pill delivered"><i class="fa-solid fa-shield-halved"></i> Assured</span>` : '<span style="color:var(--text-muted); font-size:0.78rem;">Standard</span>'}
      </td>
      <td>
        <button class="action-icon-btn" onclick="openEditProductModal('${p.id}')" title="Edit"><i class="fa-solid fa-pen"></i></button>
        <button class="action-icon-btn delete" onclick="deleteProduct('${p.id}')" title="Delete"><i class="fa-solid fa-trash"></i></button>
      </td>
    </tr>
  `).join('');
}

// --- PRODUCT MODAL (ADD / EDIT) ---
function openAddProductModal() {
  document.getElementById('productModalTitle').textContent = 'Add New Product';
  document.getElementById('formProductId').value = '';
  document.getElementById('formProductName').value = '';
  document.getElementById('formProductCategory').value = 'Mobiles';
  document.getElementById('formProductBrand').value = '';
  document.getElementById('formProductPrice').value = '';
  document.getElementById('formProductMrp').value = '';
  document.getElementById('formProductImage').value = '';
  document.getElementById('formProductAssured').checked = true;
  document.getElementById('formProductDeal').checked = false;

  openAdminModal('productModal');
}

function openEditProductModal(productId) {
  const p = adminProducts.find(item => item.id === productId);
  if (!p) return;

  document.getElementById('productModalTitle').textContent = 'Edit Product';
  document.getElementById('formProductId').value = p.id;
  document.getElementById('formProductName').value = p.name;
  document.getElementById('formProductCategory').value = p.category;
  document.getElementById('formProductBrand').value = p.brand;
  document.getElementById('formProductPrice').value = p.price;
  document.getElementById('formProductMrp').value = p.mrp;
  document.getElementById('formProductImage').value = p.image;
  document.getElementById('formProductAssured').checked = p.assured;
  document.getElementById('formProductDeal').checked = p.isDealOfDay || false;

  openAdminModal('productModal');
}

function handleProductFormSubmit(e) {
  e.preventDefault();

  const id = document.getElementById('formProductId').value;
  const name = document.getElementById('formProductName').value.trim();
  const category = document.getElementById('formProductCategory').value;
  const brand = document.getElementById('formProductBrand').value.trim();
  const price = parseFloat(document.getElementById('formProductPrice').value);
  const mrp = parseFloat(document.getElementById('formProductMrp').value);
  const image = document.getElementById('formProductImage').value.trim();
  const assured = document.getElementById('formProductAssured').checked;
  const isDealOfDay = document.getElementById('formProductDeal').checked;

  const discount = Math.round(((mrp - price) / mrp) * 100);

  if (id) {
    // Edit existing product
    const index = adminProducts.findIndex(p => p.id === id);
    if (index !== -1) {
      adminProducts[index] = {
        ...adminProducts[index],
        name, category, brand, price, mrp, discount, image, assured, isDealOfDay
      };
    }
  } else {
    // Create new product
    const newProduct = {
      id: "fk-prod-" + Date.now(),
      name,
      category,
      brand,
      price,
      mrp,
      discount,
      rating: 4.5,
      ratingCount: 1,
      assured,
      image,
      isDealOfDay,
      specs: { Brand: brand, Category: category }
    };
    adminProducts.unshift(newProduct);
  }

  saveData();
  closeAdminModal('productModal');
  renderAll();
  alert(id ? "Product updated successfully!" : "New product created and synced to storefront!");
}

function deleteProduct(productId) {
  if (confirm("Are you sure you want to delete this product from the store catalog?")) {
    adminProducts = adminProducts.filter(p => p.id !== productId);
    saveData();
    renderAll();
  }
}

// --- ORDERS TABLE (ORDERS TAB) ---
function renderOrdersTable() {
  const tbody = document.getElementById('adminOrdersTableBody');
  if (!tbody) return;

  if (adminOrders.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; padding:2rem; color:var(--text-muted);">No customer orders placed yet.</td></tr>`;
    return;
  }

  tbody.innerHTML = adminOrders.map(o => `
    <tr>
      <td style="font-weight:700; color:var(--fk-blue);">${o.id}</td>
      <td><strong>${o.customer}</strong></td>
      <td>${o.date}</td>
      <td>${o.payment}</td>
      <td style="font-weight:800;">₹${o.amount.toLocaleString('en-IN')}</td>
      <td>
        <select class="status-select" onchange="updateOrderStatus('${o.id}', this.value)">
          <option value="Placed" ${o.status === 'Placed' ? 'selected' : ''}>Placed</option>
          <option value="Packed" ${o.status === 'Packed' ? 'selected' : ''}>Packed</option>
          <option value="Shipped" ${o.status === 'Shipped' ? 'selected' : ''}>Shipped</option>
          <option value="Delivered" ${o.status === 'Delivered' ? 'selected' : ''}>Delivered</option>
        </select>
      </td>
    </tr>
  `).join('');
}

function updateOrderStatus(orderId, newStatus) {
  const order = adminOrders.find(o => o.id === orderId);
  if (order) {
    order.status = newStatus;
    saveData();
    renderRecentOrders();
  }
}

// --- CUSTOMERS TABLE ---
function renderCustomersTable() {
  const tbody = document.getElementById('adminCustomersTableBody');
  if (!tbody) return;

  tbody.innerHTML = DEFAULT_SEED_CUSTOMERS.map(c => `
    <tr>
      <td><strong>${c.name}</strong></td>
      <td>${c.email}</td>
      <td>${c.phone}</td>
      <td>${c.location}</td>
      <td style="font-weight:700; color:var(--fk-blue);">${c.ordersCount} Orders</td>
    </tr>
  `).join('');
}

// --- MODAL UTILITIES ---
function openAdminModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.classList.add('active');
}

function closeAdminModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.classList.remove('active');
}
