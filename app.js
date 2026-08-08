/* ==========================================================================
   FLIPKART MEGASTORE - APPLICATION LOGIC & STATE MANAGEMENT
   ========================================================================== */

// --- PRODUCT DATABASE ---
const PRODUCTS_DATA = [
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
    specs: {
      Display: "6.7-inch Super Retina XDR OLED 120Hz",
      Processor: "A17 Pro Chip 3nm Architecture",
      Camera: "48MP Main + 12MP Telephoto + 12MP Ultra Wide",
      Battery: "4422 mAh with 20W Fast Charging",
      Warranty: "1 Year Brand Warranty"
    },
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
    specs: {
      Display: "6.8-inch Quad HD+ Dynamic AMOLED 2X",
      Processor: "Snapdragon 8 Gen 3 for Galaxy",
      Camera: "200MP + 50MP + 12MP + 10MP Quad Camera",
      Features: "Built-in S-Pen & Galaxy AI Features",
      Warranty: "1 Year Manufacturer Warranty"
    },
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
    specs: {
      Display: "6.82-inch 2K 120Hz ProXDR Display",
      Processor: "Snapdragon 8 Gen 3",
      Charging: "100W SUPERVOOC Fast Charging",
      Camera: "50MP Hasselblad Camera for Mobile"
    },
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
    specs: {
      Processor: "Apple M3 Chip (8-Core CPU, 10-Core GPU)",
      Display: "15.3-inch Liquid Retina Display",
      Battery: "Up to 18 Hours Battery Life",
      Weight: "1.51 kg Super Slim Design"
    },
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
    specs: {
      NoiseCancelling: "Industry Leading Auto NC Optimizer",
      Battery: "30-Hour Battery Life with Quick Charge",
      Mic: "4 Beamforming Microphones for Crystal Calls"
    },
    isDealOfDay: true
  },
  {
    id: "fk-elec-03",
    name: "ASUS ROG Strix G16 Gaming Laptop (Core i7 13th Gen, RTX 4060 8GB, 16GB RAM, 1TB SSD)",
    category: "Electronics",
    brand: "ASUS",
    price: 119990,
    mrp: 149990,
    discount: 20,
    rating: 4.6,
    ratingCount: 3840,
    assured: true,
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=600&auto=format&fit=crop&q=80",
    specs: {
      Display: "16-inch FHD+ 165Hz IPS Display",
      Graphics: "NVIDIA GeForce RTX 4060 8GB GDDR6",
      Cooling: "ROG Intelligent Cooling Tri-Fan Tech"
    },
    isDealOfDay: false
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
    specs: {
      Material: "100% Genuine Stitched Leather Uppers",
      Sole: "Nike Air Cushioning Rubber Sole",
      Style: "Iconic Basketball Heritage Style"
    },
    isDealOfDay: true
  },
  {
    id: "fk-fash-02",
    name: "Levi's Men's 511 Slim Fit Stretchable Denim Jeans (Dark Indigo)",
    category: "Fashion",
    brand: "Levi's",
    price: 2199,
    mrp: 4199,
    discount: 47,
    rating: 4.3,
    ratingCount: 16540,
    assured: false,
    image: "https://images.unsplash.com/photo-1542272604-780c96856592?w=600&auto=format&fit=crop&q=80",
    specs: {
      Fit: "Slim Fit through Thigh and Leg Opening",
      Fabric: "99% Cotton, 1% Elastane",
      Care: "Machine Wash Cold"
    },
    isDealOfDay: false
  },
  {
    id: "fk-app-01",
    name: "LG 55-inch 4K Ultra HD Smart OLED TV (Dolby Vision IQ & Atmos)",
    category: "Appliances",
    brand: "LG",
    price: 89990,
    mrp: 139990,
    discount: 35,
    rating: 4.8,
    ratingCount: 8900,
    assured: true,
    image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=600&auto=format&fit=crop&q=80",
    specs: {
      Display: "Self-Lit OLED 4K Cinema Screen",
      Audio: "40W 2.2 Ch Speaker with AI Sound Pro",
      OS: "webOS Smart TV with Magic Remote"
    },
    isDealOfDay: true
  },
  {
    id: "fk-app-02",
    name: "Philips Digital Air Fryer HD9252/90 (Touchscreen with 7 Presets)",
    category: "Appliances",
    brand: "Philips",
    price: 7999,
    mrp: 12995,
    discount: 38,
    rating: 4.5,
    ratingCount: 21000,
    assured: true,
    image: "https://images.unsplash.com/photo-1585515320310-259814833e62?w=600&auto=format&fit=crop&q=80",
    specs: {
      Capacity: "4.1 Liters RapidAir Cooking Basket",
      Power: "1400 Watts Energy Efficient Motor",
      Feature: "90% Less Oil Cooking Technology"
    },
    isDealOfDay: false
  },
  {
    id: "fk-home-01",
    name: "Sleepyhead Original 3-Layered Orthopedic Memory Foam Mattress (King Size)",
    category: "Home",
    brand: "Sleepyhead",
    price: 13499,
    mrp: 21999,
    discount: 38,
    rating: 4.4,
    ratingCount: 14300,
    assured: true,
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&auto=format&fit=crop&q=80",
    specs: {
      Dimensions: "78 x 72 x 6 Inches (King Size)",
      Support: "High Density Base Foam with Pressure Relieving Memory Foam",
      Warranty: "10 Years Limited Warranty"
    },
    isDealOfDay: false
  },
  {
    id: "fk-beauty-01",
    name: "LEGO Star Wars Millennium Falcon Building Kit (1351 Pieces)",
    category: "Beauty",
    brand: "LEGO",
    price: 14999,
    mrp: 17999,
    discount: 16,
  {
    id: "fk-beauty-01",
    name: "LEGO Star Wars Millennium Falcon Building Kit (1351 Pieces)",
    category: "Beauty",
    brand: "LEGO",
    price: 14999,
    mrp: 17999,
    discount: 16,
    rating: 4.9,
    ratingCount: 3100,
    assured: true,
    image: "https://images.unsplash.com/photo-1585366119957-e9730b6d0f60?w=600&auto=format&fit=crop&q=80",
    specs: {
      Pieces: "1,351 Authentic LEGO Bricks",
      Minifigures: "Includes Finn, Chewbacca, Lando Calrissian & C-3PO",
      Age: "10+ Years Collectors Edition"
    },
    isDealOfDay: true
  }
];

// Read from localStorage if admin has modified products
let PRODUCTS_DATA = DEFAULT_SEED_PRODUCTS;
if (localStorage.getItem('fk_products')) {
  PRODUCTS_DATA = JSON.parse(localStorage.getItem('fk_products'));
} else {
  localStorage.setItem('fk_products', JSON.stringify(DEFAULT_SEED_PRODUCTS));
}

// --- STATE MANAGEMENT ---
let cartState = JSON.parse(localStorage.getItem('fk_cart') || '[]');
let wishlistState = new Set(JSON.parse(localStorage.getItem('fk_wishlist') || '[]'));
let activeFilters = {
  category: 'All',
  maxPrice: 250000,
  selectedBrands: new Set(),
  minRating: 0,
  assuredOnly: false,
  searchQuery: ''
};
let currentSort = 'relevance';
let currentSlideIndex = 0;
let carouselInterval = null;

// --- INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
  if (localStorage.getItem('fk_products')) {
    PRODUCTS_DATA = JSON.parse(localStorage.getItem('fk_products'));
  }
  initHeroCarousel();
  initDealsTimer();
  renderBrandFilters();
  renderDeals();
  applyFilters();
  updateBadgeCounts();
  initSearchAutocomplete();
});

// --- HERO CAROUSEL LOGIC ---
function initHeroCarousel() {
  const slides = document.getElementById('carouselSlides');
  if (!slides) return;
  
  carouselInterval = setInterval(() => {
    moveSlide(1);
  }, 5000);
}

function moveSlide(direction) {
  const slides = document.getElementById('carouselSlides');
  const dots = document.querySelectorAll('.carousel-dots .dot');
  if (!slides) return;

  currentSlideIndex = (currentSlideIndex + direction + 3) % 3;
  slides.style.transform = `translateX(-${currentSlideIndex * 100}%)`;

  dots.forEach((dot, index) => {
    dot.classList.toggle('active', index === currentSlideIndex);
  });
}

function goToSlide(index) {
  currentSlideIndex = index;
  moveSlide(0);
}

// --- DEALS OF THE DAY COUNTDOWN TIMER ---
function initDealsTimer() {
  let secondsLeft = 7 * 3600 + 42 * 60 + 18;
  const timerElem = document.getElementById('dealTimer');

  setInterval(() => {
    if (secondsLeft <= 0) secondsLeft = 24 * 3600;
    secondsLeft--;

    const hrs = Math.floor(secondsLeft / 3600).toString().padStart(2, '0');
    const mins = Math.floor((secondsLeft % 3600) / 60).toString().padStart(2, '0');
    const secs = (secondsLeft % 60).toString().padStart(2, '0');

    if (timerElem) {
      timerElem.textContent = `${hrs} : ${mins} : ${secs}`;
    }
  }, 1000);
}

// --- RENDER DEALS OF THE DAY ---
function renderDeals() {
  const container = document.getElementById('dealsGrid');
  if (!container) return;

  const deals = PRODUCTS_DATA.filter(p => p.isDealOfDay);
  container.innerHTML = deals.map(p => `
    <div class="deal-card" onclick="openProductDetail('${p.id}')">
      <div class="deal-img-wrapper">
        <span class="img-lock-badge"><i class="fa-solid fa-lock"></i></span>
        <img src="${p.image}" alt="${p.name}" loading="lazy">
      </div>
      <div class="deal-name">${p.name}</div>
      <div class="deal-offer">Flat ${p.discount}% OFF</div>
      <div class="deal-sub">Grab Now! ₹${p.price.toLocaleString('en-IN')}</div>
    </div>
  `).join('');
}

// --- RENDER BRAND FILTERS ---
function renderBrandFilters() {
  const container = document.getElementById('brandCheckboxesList');
  if (!container) return;

  const brands = Array.from(new Set(PRODUCTS_DATA.map(p => p.brand))).sort();
  container.innerHTML = brands.map(brand => `
    <label class="checkbox-option">
      <input type="checkbox" value="${brand}" onchange="toggleBrandFilter('${brand}', this.checked)">
      ${brand}
    </label>
  `).join('');
}

function toggleBrandFilter(brand, isChecked) {
  if (isChecked) {
    activeFilters.selectedBrands.add(brand);
  } else {
    activeFilters.selectedBrands.delete(brand);
  }
  applyFilters();
}

// --- FILTER & SORT ENGINE ---
function applyFilters() {
  const assuredToggle = document.getElementById('assuredFilter');
  if (assuredToggle) {
    activeFilters.assuredOnly = assuredToggle.checked;
  }

  const ratingInputs = document.getElementsByName('ratingFilter');
  for (let input of ratingInputs) {
    if (input.checked) {
      activeFilters.minRating = parseFloat(input.value);
      break;
    }
  }

  let filtered = PRODUCTS_DATA.filter(p => {
    // Category Filter
    if (activeFilters.category !== 'All' && activeFilters.category !== 'Top Offers') {
      if (p.category !== activeFilters.category) return false;
    }
    if (activeFilters.category === 'Top Offers' && p.discount < 20) {
      return false;
    }
    // Max Price
    if (p.price > activeFilters.maxPrice) return false;
    // Brand
    if (activeFilters.selectedBrands.size > 0 && !activeFilters.selectedBrands.has(p.brand)) return false;
    // Rating
    if (p.rating < activeFilters.minRating) return false;
    // Flipkart Assured
    if (activeFilters.assuredOnly && !p.assured) return false;
    // Search Query
    if (activeFilters.searchQuery.trim() !== '') {
      const q = activeFilters.searchQuery.toLowerCase();
      const matchName = p.name.toLowerCase().includes(q);
      const matchBrand = p.brand.toLowerCase().includes(q);
      const matchCategory = p.category.toLowerCase().includes(q);
      if (!matchName && !matchBrand && !matchCategory) return false;
    }
    return true;
  });

  // Sorting
  if (currentSort === 'price-low') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (currentSort === 'price-high') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (currentSort === 'rating') {
    filtered.sort((a, b) => b.rating - a.rating);
  } else if (currentSort === 'discount') {
    filtered.sort((a, b) => b.discount - a.discount);
  }

  renderProductGrid(filtered);
}

function renderProductGrid(products) {
  const grid = document.getElementById('productGrid');
  const countElem = document.getElementById('resultCount');
  if (!grid) return;

  if (countElem) {
    countElem.textContent = `Showing ${products.length} product${products.length === 1 ? '' : 's'}`;
  }

  if (products.length === 0) {
    grid.innerHTML = `
      <div class="no-results-box">
        <div class="no-results-icon"><i class="fa-solid fa-box-open"></i></div>
        <h3 class="no-results-title">No products found</h3>
        <p class="no-results-desc">Try clearing your filters or searching for something else.</p>
        <button class="checkout-btn" onclick="resetFilters()">Reset All Filters</button>
      </div>
    `;
    return;
  }

  grid.innerHTML = products.map(p => {
    const isWishlisted = wishlistState.has(p.id);
    return `
      <div class="product-card">
        <button class="wishlist-heart-btn ${isWishlisted ? 'active' : ''}" onclick="toggleWishlist('${p.id}', event)">
          <i class="${isWishlisted ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
        </button>

        <div class="product-img-wrapper" onclick="openProductDetail('${p.id}')">
          <span class="img-lock-badge"><i class="fa-solid fa-lock"></i></span>
          <img src="${p.image}" alt="${p.name}" loading="lazy">
        </div>

        <div class="product-info">
          <span class="product-brand">${p.brand}</span>
          <h3 class="product-title" onclick="openProductDetail('${p.id}')">${p.name}</h3>

          <div class="product-rating-row">
            <span class="rating-badge">${p.rating} <i class="fa-solid fa-star" style="font-size:0.65rem;"></i></span>
            <span class="rating-count">(${p.ratingCount.toLocaleString('en-IN')})</span>
            ${p.assured ? `<span class="assured-tag"><i class="fa-solid fa-shield-halved"></i> Assured</span>` : ''}
          </div>

          <div class="product-price-row">
            <span class="current-price">₹${p.price.toLocaleString('en-IN')}</span>
            <span class="original-price">₹${p.mrp.toLocaleString('en-IN')}</span>
            <span class="discount-percentage">${p.discount}% off</span>
          </div>

          <div class="delivery-tag">Free delivery by <span>Tomorrow</span></div>

          <button class="card-action-btn" onclick="addToCart('${p.id}')">
            <i class="fa-solid fa-cart-plus"></i> Add to Cart
          </button>
        </div>
      </div>
    `;
  }).join('');
}

// --- FILTER ACTIONS ---
function setCategoryFilter(category) {
  activeFilters.category = category;
  
  const items = document.querySelectorAll('.filter-category-item');
  items.forEach(item => {
    const text = item.textContent.trim();
    if ((category === 'All' && text.includes('All Categories')) || text.includes(category)) {
      item.classList.add('active');
    } else {
      item.classList.remove('active');
    }
  });

  const pills = document.querySelectorAll('.search-tag-pill');
  pills.forEach(pill => {
    const text = pill.textContent.trim();
    if ((category === 'All' && text === 'All') || text.includes(category)) {
      pill.classList.add('active');
    } else {
      pill.classList.remove('active');
    }
  });

  applyFilters();
}

function filterByCategory(category) {
  setCategoryFilter(category);
  window.scrollTo({ top: 480, behavior: 'smooth' });
}

function updatePriceValue(val) {
  activeFilters.maxPrice = parseFloat(val);
  const label = document.getElementById('maxPriceLabel');
  if (label) {
    label.textContent = `Max: ₹${parseFloat(val).toLocaleString('en-IN')}`;
  }
}

function setSort(sortType, btnElem) {
  currentSort = sortType;
  const buttons = document.querySelectorAll('.sort-btn');
  buttons.forEach(btn => btn.classList.remove('active'));
  if (btnElem) btnElem.classList.add('active');
  applyFilters();
}

function resetFilters() {
  activeFilters = {
    category: 'All',
    maxPrice: 250000,
    selectedBrands: new Set(),
    minRating: 0,
    assuredOnly: false,
    searchQuery: ''
  };

  const range = document.getElementById('priceRange');
  if (range) range.value = 250000;
  updatePriceValue(250000);

  const assured = document.getElementById('assuredFilter');
  if (assured) assured.checked = false;

  const checkboxes = document.querySelectorAll('#brandCheckboxesList input');
  checkboxes.forEach(cb => cb.checked = false);

  const searchInput = document.getElementById('searchInput');
  if (searchInput) searchInput.value = '';

  const mainSearchInput = document.getElementById('mainSearchInput');
  if (mainSearchInput) mainSearchInput.value = '';

  setCategoryFilter('All');
}

// --- SEARCH AUTOCOMPLETE ---
function initSearchAutocomplete() {
  const searchPairs = [
    { input: document.getElementById('searchInput'), dropdown: document.getElementById('searchAutocomplete') },
    { input: document.getElementById('mainSearchInput'), dropdown: document.getElementById('mainSearchAutocomplete') }
  ];

  searchPairs.forEach(({ input, dropdown }) => {
    if (!input || !dropdown) return;

    input.addEventListener('input', (e) => {
      const query = e.target.value.toLowerCase().trim();
      activeFilters.searchQuery = query;

      // Sync both input values
      searchPairs.forEach(pair => {
        if (pair.input && pair.input !== input) {
          pair.input.value = e.target.value;
        }
      });

      applyFilters();

      if (query.length === 0) {
        dropdown.classList.remove('active');
        return;
      }

      const matches = PRODUCTS_DATA.filter(p => p.name.toLowerCase().includes(query) || p.brand.toLowerCase().includes(query) || p.category.toLowerCase().includes(query)).slice(0, 5);

      if (matches.length > 0) {
        dropdown.innerHTML = matches.map(m => `
          <div class="autocomplete-item" onclick="openProductDetail('${m.id}'); closeAutocomplete();">
            <div style="position:relative; flex-shrink:0;">
              <span class="img-lock-badge sm"><i class="fa-solid fa-lock"></i></span>
              <img src="${m.image}" alt="${m.name}">
            </div>
            <div class="autocomplete-info">
              <div class="autocomplete-title">${m.name}</div>
              <div class="autocomplete-price">₹${m.price.toLocaleString('en-IN')}</div>
            </div>
          </div>
        `).join('');
        dropdown.classList.add('active');
      } else {
        dropdown.classList.remove('active');
      }
    });

    document.addEventListener('click', (e) => {
      if (!input.contains(e.target) && !dropdown.contains(e.target)) {
        dropdown.classList.remove('active');
      }
    });
  });

  const mainSearchBtn = document.getElementById('mainSearchBtn');
  if (mainSearchBtn) {
    mainSearchBtn.addEventListener('click', () => {
      const mainInput = document.getElementById('mainSearchInput');
      if (mainInput) {
        activeFilters.searchQuery = mainInput.value.toLowerCase().trim();
        applyFilters();
        window.scrollTo({ top: 520, behavior: 'smooth' });
      }
    });
  }
}

function closeAutocomplete() {
  const d1 = document.getElementById('searchAutocomplete');
  const d2 = document.getElementById('mainSearchAutocomplete');
  if (d1) d1.classList.remove('active');
  if (d2) d2.classList.remove('active');
}

// --- WISHLIST MANAGEMENT ---
function toggleWishlist(productId, e) {
  if (e) e.stopPropagation();
  
  if (wishlistState.has(productId)) {
    wishlistState.delete(productId);
  } else {
    wishlistState.add(productId);
  }
  
  localStorage.setItem('fk_wishlist', JSON.stringify(Array.from(wishlistState)));
  updateBadgeCounts();
  applyFilters();
  renderWishlistModal();
}

function updateBadgeCounts() {
  const cartBadge = document.getElementById('cartCount');
  const wishlistBadge = document.getElementById('wishlistCount');
  
  const totalCartItems = cartState.reduce((sum, item) => sum + item.quantity, 0);

  if (cartBadge) cartBadge.textContent = totalCartItems;
  if (wishlistBadge) wishlistBadge.textContent = wishlistState.size;
}

// --- PRODUCT DETAIL MODAL ---
function openProductDetail(productId) {
  const product = PRODUCTS_DATA.find(p => p.id === productId);
  if (!product) return;

  const content = document.getElementById('productDetailContent');
  if (!content) return;

  content.innerHTML = `
    <div class="detail-gallery">
      <div class="detail-main-img">
        <span class="img-lock-badge"><i class="fa-solid fa-lock"></i></span>
        <img id="detailMainImg" src="${product.image}" alt="${product.name}">
      </div>
      <div class="detail-thumbnails">
        <div class="thumb-img active" onclick="switchDetailImg('${product.image}', this)">
          <span class="img-lock-badge sm"><i class="fa-solid fa-lock"></i></span>
          <img src="${product.image}">
        </div>
        <div class="thumb-img" onclick="switchDetailImg('https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600', this)">
          <span class="img-lock-badge sm"><i class="fa-solid fa-lock"></i></span>
          <img src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600">
        </div>
        <div class="thumb-img" onclick="switchDetailImg('https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600', this)">
          <span class="img-lock-badge sm"><i class="fa-solid fa-lock"></i></span>
          <img src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600">
        </div>
      </div>
      <div class="detail-buttons-row">
        <button class="btn-add-cart" onclick="addToCart('${product.id}'); closeModal('productDetailModal'); openModal('cartModal');">
          <i class="fa-solid fa-cart-shopping"></i> ADD TO CART
        </button>
        <button class="btn-buy-now" onclick="addToCart('${product.id}'); closeModal('productDetailModal'); startCheckout();">
          <i class="fa-solid fa-bolt"></i> BUY NOW
        </button>
      </div>
    </div>

    <div class="detail-info">
      <h1 class="detail-title">${product.name}</h1>
      
      <div class="product-rating-row">
        <span class="rating-badge">${product.rating} <i class="fa-solid fa-star" style="font-size:0.65rem;"></i></span>
        <span class="rating-count">${product.ratingCount.toLocaleString('en-IN')} Ratings & Reviews</span>
        ${product.assured ? `<span class="assured-tag"><i class="fa-solid fa-shield-halved"></i> Flipkart Assured</span>` : ''}
      </div>

      <div class="detail-price-box">
        <span class="current-price" style="font-size: 1.6rem;">₹${product.price.toLocaleString('en-IN')}</span>
        <span class="original-price" style="font-size: 1.1rem;">₹${product.mrp.toLocaleString('en-IN')}</span>
        <span class="discount-percentage" style="font-size: 1.1rem;">${product.discount}% off</span>
      </div>

      <div class="offers-box">
        <div class="offers-title"><i class="fa-solid fa-tag"></i> Available Bank Offers</div>
        <div class="offer-item"><i class="fa-solid fa-circle-check" style="color:var(--fk-green);"></i> 10% Instant Discount on HDFC Credit Cards up to ₹1,500</div>
        <div class="offer-item"><i class="fa-solid fa-circle-check" style="color:var(--fk-green);"></i> 5% Cashback on Flipkart Axis Bank Credit Card</div>
        <div class="offer-item"><i class="fa-solid fa-circle-check" style="color:var(--fk-green);"></i> No Cost EMI starting at ₹2,250/month</div>
      </div>

      <div>
        <div style="font-size: 0.85rem; font-weight: 700; color: var(--text-main);">Delivery & Services</div>
        <div class="pincode-box">
          <input type="text" class="pincode-input" id="pincodeInput" placeholder="Enter Pincode (e.g. 560001)" value="560001">
          <button class="pincode-btn" onclick="checkPincode()">Check</button>
        </div>
        <div class="pincode-result" id="pincodeResult">Delivery by Tomorrow, 5 PM | Free Delivery</div>
      </div>

      <div>
        <div style="font-size: 0.9rem; font-weight: 700; color: var(--text-main); margin-bottom: 0.5rem;">Specifications</div>
        <table class="specs-table">
          ${Object.entries(product.specs || {}).map(([key, val]) => `
            <tr>
              <td>${key}</td>
              <td>${val}</td>
            </tr>
          `).join('')}
        </table>
      </div>
    </div>
  `;

  openModal('productDetailModal');
}

function switchDetailImg(src, thumbElem) {
  const mainImg = document.getElementById('detailMainImg');
  if (mainImg) mainImg.src = src;

  const thumbs = document.querySelectorAll('.thumb-img');
  thumbs.forEach(t => t.classList.remove('active'));
  if (thumbElem) thumbElem.classList.add('active');
}

function checkPincode() {
  const val = document.getElementById('pincodeInput').value.trim();
  const res = document.getElementById('pincodeResult');
  if (val.length === 6 && !isNaN(val)) {
    res.textContent = `Express Delivery by Tomorrow to ${val} | Cash on Delivery Available`;
    res.style.color = 'var(--fk-green)';
  } else {
    res.textContent = 'Please enter a valid 6-digit Pincode';
    res.style.color = 'var(--fk-red)';
  }
}

// --- CART MANAGEMENT ---
function addToCart(productId) {
  const product = PRODUCTS_DATA.find(p => p.id === productId);
  if (!product) return;

  const existingItem = cartState.find(item => item.product.id === productId);
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cartState.push({ product, quantity: 1 });
  }

  localStorage.setItem('fk_cart', JSON.stringify(cartState));
  updateBadgeCounts();
  renderCartModal();
}

function updateCartQuantity(productId, delta) {
  const item = cartState.find(i => i.product.id === productId);
  if (!item) return;

  item.quantity += delta;
  if (item.quantity <= 0) {
    cartState = cartState.filter(i => i.product.id !== productId);
  }

  localStorage.setItem('fk_cart', JSON.stringify(cartState));
  updateBadgeCounts();
  renderCartModal();
}

function removeFromCart(productId) {
  cartState = cartState.filter(i => i.product.id !== productId);
  localStorage.setItem('fk_cart', JSON.stringify(cartState));
  updateBadgeCounts();
  renderCartModal();
}

function renderCartModal() {
  const listElem = document.getElementById('cartItemsList');
  const countElem = document.getElementById('cartTotalItemsCount');
  const summaryCount = document.getElementById('summaryItemCount');
  const totalMrpElem = document.getElementById('summaryTotalMrp');
  const totalDiscountElem = document.getElementById('summaryTotalDiscount');
  const finalPayableElem = document.getElementById('summaryFinalPayable');
  const savingsBanner = document.getElementById('summarySavingsBanner');

  if (!listElem) return;

  const totalItemsCount = cartState.reduce((sum, i) => sum + i.quantity, 0);
  let totalMrp = 0;
  let totalPayable = 0;

  cartState.forEach(i => {
    totalMrp += i.product.mrp * i.quantity;
    totalPayable += i.product.price * i.quantity;
  });

  const totalDiscount = totalMrp - totalPayable;

  if (countElem) countElem.textContent = totalItemsCount;
  if (summaryCount) summaryCount.textContent = totalItemsCount;
  if (totalMrpElem) totalMrpElem.textContent = `₹${totalMrp.toLocaleString('en-IN')}`;
  if (totalDiscountElem) totalDiscountElem.textContent = `-₹${totalDiscount.toLocaleString('en-IN')}`;
  if (finalPayableElem) finalPayableElem.textContent = `₹${totalPayable.toLocaleString('en-IN')}`;
  if (savingsBanner) savingsBanner.textContent = `You will save ₹${totalDiscount.toLocaleString('en-IN')} on this order`;

  if (cartState.length === 0) {
    listElem.innerHTML = `
      <div style="text-align: center; padding: 2rem; color: var(--text-secondary);">
        <i class="fa-solid fa-cart-arrow-down" style="font-size: 3rem; margin-bottom: 1rem; color: var(--text-muted);"></i>
        <h3>Your Cart is Empty</h3>
        <p style="font-size: 0.85rem; margin-top: 0.35rem;">Add items to it now to place an order!</p>
      </div>
    `;
    return;
  }

  listElem.innerHTML = cartState.map(item => `
    <div class="cart-item-row">
      <div style="position:relative; flex-shrink:0;">
        <span class="img-lock-badge sm"><i class="fa-solid fa-lock"></i></span>
        <img src="${item.product.image}" class="cart-item-img" alt="${item.product.name}">
      </div>
      <div class="cart-item-details">
        <div class="cart-item-title">${item.product.name}</div>
        <div class="cart-item-price">
          <span>₹${item.product.price.toLocaleString('en-IN')}</span>
          <span style="font-size:0.8rem; color:var(--text-muted); text-decoration:line-through;">₹${item.product.mrp.toLocaleString('en-IN')}</span>
          <span style="font-size:0.8rem; color:var(--fk-green);">${item.product.discount}% off</span>
        </div>

        <div class="cart-qty-controls">
          <button class="qty-btn" onclick="updateCartQuantity('${item.product.id}', -1)">-</button>
          <span class="qty-count">${item.quantity}</span>
          <button class="qty-btn" onclick="updateCartQuantity('${item.product.id}', 1)">+</button>
          
          <button class="remove-item-btn" onclick="removeFromCart('${item.product.id}')">REMOVE</button>
        </div>
      </div>
    </div>
  `).join('');
}

// --- WISHLIST MODAL ---
function renderWishlistModal() {
  const container = document.getElementById('wishlistItemsList');
  const countElem = document.getElementById('wishlistModalCount');
  if (!container) return;

  const wishlistedProducts = PRODUCTS_DATA.filter(p => wishlistState.has(p.id));

  if (countElem) countElem.textContent = wishlistedProducts.length;

  if (wishlistedProducts.length === 0) {
    container.innerHTML = `
      <div style="text-align: center; padding: 2rem; color: var(--text-secondary);">
        <i class="fa-regular fa-heart" style="font-size: 3rem; margin-bottom: 1rem; color: var(--text-muted);"></i>
        <h3>Your Wishlist is Empty</h3>
        <p style="font-size: 0.85rem; margin-top: 0.35rem;">Save your favorite items here to purchase later!</p>
      </div>
    `;
    return;
  }

  container.innerHTML = wishlistedProducts.map(p => `
    <div class="cart-item-row">
      <div style="position:relative; flex-shrink:0;">
        <span class="img-lock-badge sm"><i class="fa-solid fa-lock"></i></span>
        <img src="${p.image}" class="cart-item-img" alt="${p.name}">
      </div>
      <div class="cart-item-details">
        <div class="cart-item-title">${p.name}</div>
        <div class="cart-item-price">
          <span>₹${p.price.toLocaleString('en-IN')}</span>
          <span style="font-size:0.8rem; color:var(--fk-green);">${p.discount}% off</span>
        </div>
        <div style="margin-top: 0.5rem; display: flex; gap: 1rem;">
          <button class="view-all-btn" onclick="addToCart('${p.id}'); toggleWishlist('${p.id}'); closeModal('wishlistModal'); openModal('cartModal');">Move to Cart</button>
          <button class="remove-item-btn" onclick="toggleWishlist('${p.id}')">Remove</button>
        </div>
      </div>
    </div>
  `).join('');
}

// --- CHECKOUT WORKFLOW ---
function startCheckout() {
  if (cartState.length === 0) {
    alert("Your cart is empty! Please add products before checking out.");
    return;
  }
  closeModal('cartModal');
  
  document.getElementById('checkoutStep1').style.display = 'block';
  document.getElementById('checkoutStep2').style.display = 'none';
  document.getElementById('checkoutStep3').style.display = 'none';
  
  document.getElementById('stepIndicator1').classList.add('active');
  document.getElementById('stepIndicator2').classList.remove('active');
  document.getElementById('stepIndicator3').classList.remove('active');

  openModal('checkoutModal');
}

function proceedToPayment(e) {
  e.preventDefault();
  document.getElementById('checkoutStep1').style.display = 'none';
  document.getElementById('checkoutStep2').style.display = 'block';
  
  document.getElementById('stepIndicator2').classList.add('active');
}

function placeFinalOrder(e) {
  e.preventDefault();
  
  const randomOrderId = "FK-" + Math.floor(10000000 + Math.random() * 90000000);
  const idElem = document.getElementById('confirmedOrderId');
  if (idElem) idElem.textContent = `ORDER #${randomOrderId}`;

  // Calculate order total before clearing cart
  let orderTotal = cartState.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

  // Sync with Admin Portal orders
  const existingOrders = JSON.parse(localStorage.getItem('fk_orders') || '[]');
  const newOrderObj = {
    id: randomOrderId,
    customer: "Rahul Sharma",
    date: new Date().toISOString().split('T')[0],
    payment: "UPI / Online Payment",
    amount: orderTotal || 49999,
    status: "Placed"
  };
  existingOrders.unshift(newOrderObj);
  localStorage.setItem('fk_orders', JSON.stringify(existingOrders));

  // Empty cart
  cartState = [];
  localStorage.setItem('fk_cart', JSON.stringify([]));
  updateBadgeCounts();

  document.getElementById('checkoutStep2').style.display = 'none';
  document.getElementById('checkoutStep3').style.display = 'block';
  document.getElementById('stepIndicator3').classList.add('active');

  // Trigger celebration visual
  triggerConfetti();
}

function triggerConfetti() {
  // Simple CSS celebration particle creator
  for (let i = 0; i < 30; i++) {
    const particle = document.createElement('div');
    particle.style.position = 'fixed';
    particle.style.width = '10px';
    particle.style.height = '10px';
    particle.style.backgroundColor = ['#2874f0', '#ffe500', '#fb641b', '#388e3c', '#e84393'][Math.floor(Math.random() * 5)];
    particle.style.left = Math.random() * 100 + 'vw';
    particle.style.top = '-10px';
    particle.style.zIndex = '3000';
    particle.style.borderRadius = '50%';
    particle.style.transition = 'transform 2.5s ease-out, opacity 2.5s ease-out';
    document.body.appendChild(particle);

    setTimeout(() => {
      particle.style.transform = `translate(${Math.random() * 200 - 100}px, ${window.innerHeight}px) rotate(${Math.random() * 360}deg)`;
      particle.style.opacity = '0';
    }, 50);

    setTimeout(() => particle.remove(), 2600);
  }
}

// --- MODAL UTILITIES ---
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add('active');
    if (modalId === 'cartModal') renderCartModal();
    if (modalId === 'wishlistModal') renderWishlistModal();
  }
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.classList.remove('active');
}

function handleLoginSubmit(e) {
  e.preventDefault();
  const val = document.getElementById('loginInput').value;
  alert(`OTP sent successfully to ${val}. Logged in!`);
  closeModal('loginModal');
  const btn = document.getElementById('loginBtn');
  if (btn) btn.textContent = 'Account';
}

// --- SHOPASSIST AI CHAT WIDGET ---
function toggleChatWidget() {
  const win = document.getElementById('chatWidgetWindow');
  if (win) win.classList.toggle('active');
}

function handleChatKeyPress(e) {
  if (e.key === 'Enter') sendChatMessage();
}

function sendChatMessage() {
  const input = document.getElementById('chatInput');
  const body = document.getElementById('chatWidgetBody');
  if (!input || !body) return;

  const msg = input.value.trim();
  if (msg === '') return;

  // Append user message
  const userDiv = document.createElement('div');
  userDiv.className = 'chat-msg user';
  userDiv.textContent = msg;
  body.appendChild(userDiv);

  input.value = '';
  body.scrollTop = body.scrollHeight;

  // Bot response logic
  setTimeout(() => {
    const botDiv = document.createElement('div');
    botDiv.className = 'chat-msg bot';
    
    const lower = msg.toLowerCase();
    if (lower.includes('order') || lower.includes('status') || lower.includes('track')) {
      botDiv.textContent = '📦 Your recent order #FK-89472910 is currently being packed. Delivery is scheduled by Tomorrow, 5 PM!';
    } else if (lower.includes('return') || lower.includes('refund')) {
      botDiv.textContent = '🔄 Flipkart offers a 7-Day Hassle-Free Replacement Policy on all Flipkart Assured electronics & apparel.';
    } else if (lower.includes('iphone') || lower.includes('mobile')) {
      botDiv.textContent = '📱 Check out our Flagship Mobile Sale! The iPhone 15 Pro Max is currently 15% off at ₹1,34,900.';
    } else if (lower.includes('discount') || lower.includes('offer')) {
      botDiv.textContent = '🏷️ You can get 10% Instant Discount on HDFC Credit Cards + Extra 5% Cashback with Flipkart Axis Bank Card!';
    } else {
      botDiv.textContent = `I am happy to assist you with "${msg}". Feel free to ask about products, delivery pincodes, or offers!`;
    }

    body.appendChild(botDiv);
    body.scrollTop = body.scrollHeight;
  }, 600);
}
