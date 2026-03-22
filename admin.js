// ============================================
// FIREBASE CONFIGURATION
// ============================================
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// Initialize Firebase
const app = firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

// ============================================
// PRODUCT CATEGORIES AND DATA
// ============================================

// Product data structure
const productCategories = {
  bmw: {
    name: "BMW",
    icon: "🔷",
    products: [
      "BMW 1 Series (E81)", "BMW 1 Series (E82)", "BMW 1 Series (E87)", "BMW 1 Series (E88)",
      "BMW 1 Series (F20)", "BMW 1 Series (F21)", "BMW 1 Series (F40)", "BMW 1 Series (F52)",
      "BMW 1 Series (F70)", "BMW 1 Series (MCoupe)", "BMW 2 Series (1600-2)", "BMW 2 Series (Active Tourer)",
      "BMW 2 Series (F22)", "BMW 2 Series (F23)", "BMW 2 Series (G42)", "BMW 2 Series (Gran Coupe)",
      "BMW 2 Series (Gran Tourer)", "BMW 1500", "BMW 1600 GT", "BMW 303", "BMW 320 Cabriolet",
      "BMW 326", "BMW 327", "BMW 328", "BMW 329", "BMW 335", "BMW 340", "BMW 501", "BMW 502-V8",
      "BMW 503", "BMW 507", "BMW 600", "BMW 700", "BMW 3/15 DA-1", "BMW 3/15 DA-2",
      "BMW 3/15 DA-3(Wartburg)", "BMW 3/15 DA-4", "BMW 3/20", "BMW New Six(E3)",
      "BMW 3 Series Compact", "BMW 3 Series E21", "BMW 3 Series E30", "BMW 3 Series E36",
      "BMW 3 Series E46", "BMW 3 Series E90 (Saloon)", "BMW 3 Series E91 (Touring)",
      "BMW 3 Series E92 (Coupe)", "BMW 3 Series E93 (Convertible)", "BMW 3 Series F30 (Sedan)",
      "BMW 3 Series F31 (Touring)", "BMW 3 Series F34 (Gran Tourismo)", "BMW 3 Series G20 (Sedan)",
      "BMW 3 Series G21 (Touring)", "BMW 4 Series F32 (Coupe)", "BMW 4 Series F33 (Convertible)",
      "BMW 4 Series F36 (Gran Coupe)", "BMW 4 Series G22 (Coupe)", "BMW 4 Series G23 (Convertible)",
      "BMW 4 Series G26 (Gran Coupe)", "BMW 5 Series E12", "BMW 5 Series E28", "BMW 5 Series E34",
      "BMW 5 Series E39", "BMW 5 Series E60 (Saloon)", "BMW 5 Series E61 (Touring)",
      "BMW 5 Series F07 (Gran Tourismo)", "BMW 5 Series F10 (Saloon)", "BMW 5 Series F11 (Touring)",
      "BMW 5 Series F18 (LongWheel Base Saloon)", "BMW 5 Series G30 (Sedan)", "BMW 5 Series G31 (Touring)",
      "BMW 5 Series G60 (Saloon)", "BMW 5 Series G61 (Touring)", "BMW 5 Series G68 (LongWheel Based Sedan)",
      "BMW 6 Series E24", "BMW 6 Series E63 (Coupe)", "BMW 6 Series E64 (Convertible)",
      "BMW 6 Series F06 (Gran Tourismo)", "BMW 6 Series F12 (Convertible)", "BMW 6 Series F13 (Coupe)",
      "BMW 6 Series G32 (Gran Tourismo)", "BMW 7 Series E23", "BMW 7 Series E32", "BMW 7 Series E38",
      "BMW 7 Series E65", "BMW 7 Series E66 (Saloon)", "BMW 7 Series F01 (ShortWheel Base Luxury Sedan)",
      "BMW 7 Series F02 (LongWheel Base Luxury Sedan)", "BMW 7 Series G11 (ShortWheel Base Luxury Saloon)",
      "BMW 7 Series G12 (LongWheel Base Luxury Saloon)", "BMW 7 Series G70", "BMW 8 Series E31",
      "BMW 8 Series G14 (Convertible)", "BMW 8 Series G15 (Coupe)", "BMW 8 Series G16 (Gran Coupe)",
      "BMW X1", "BMW X1 E84", "BMW X1 F48", "BMW X1 U11", "BMW X2", "BMW X3", "BMW X4", "BMW X5",
      "BMW X5 E53", "BMW X5 E70", "BMW X5 F15", "BMW X5 F85", "BMW X6", "BMW X7", "BMW M1", "BMW M2",
      "BMW M3", "BMW M4", "BMW M5", "BMW M6", "BMW M7", "BMW M8", "BMW i3", "BMW i4", "BMW i7",
      "BMW i8", "BMW iX", "BMW iX3", "BMW Z1", "BMW Z2", "BMW Z3", "BMW Z3 M Roadster",
      "BMW Z4 E85", "BMW Z4 E89", "BMW Z4 M Roadster", "BMW Z8"
    ]
  },
  skoda: {
    name: "Skoda",
    icon: "🔶",
    products: [
      "Skoda Kushaq", "Skoda Kylaq", "Skoda Superb 2015"
      // Add more Skoda models
    ]
  },
  ducati: {
    name: "Ducati",
    icon: "🔴",
    products: [
      "Ducati 24 Horas", "Ducati 50 Scrambler", "Ducati 60", "Ducati 60 Sport",
      "Ducati 65 Sport", "Ducati 98", "Ducati 100 Scrambler", "Ducati 125 Scrambler",
      "Ducati 125TS", "Ducati 239 Mark3", "Ducati 250GT", "Ducati 250 Mark3",
      "Ducati 250 Scrambler", "Ducati 350 Mark3", "Ducati 350 Scrambler", "Ducati 450 Mark3",
      "Ducati 450RT", "Ducati 450 Scrambler", "Ducati 500 Sport", "Ducati 600 Monster",
      "Ducati 748", "Ducati 749", "Ducati 848", "Ducati 900 Monster", "Ducati 916",
      "Ducati 999", "Ducati Diavel", "Ducati Monster1200", "Ducati Multistrada V2",
      "Ducati Multistrada V4", "Ducati Panigale"
    ]
  },
  kawasaki: {
    name: "Kawasaki",
    icon: "💚",
    products: [
      "Kawasaki Eliminator 500", "Kawasaki KLX230R", "Kawasaki KLX250", "Kawasaki KLX300R",
      "Kawasaki Ninja 650", "Kawasaki Ninja 1000", "Kawasaki Ninja 300", "Kawasaki Ninja H2",
      "Kawasaki Ninja H2R", "Kawasaki Vulcan 1700 Voyager", "Kawasaki ZX6R", "Kawasaki Z900",
      "Kawasaki Z1000", "Kawasaki Versys", "Kawasaki W800"
    ]
  }
};

// ============================================
// UI FUNCTIONS
// ============================================

function switchTab(tabName) {
  // Hide all tabs
  document.querySelectorAll('.tab-content').forEach(tab => {
    tab.classList.remove('active');
  });
  
  // Remove active class from all buttons
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  
  // Show selected tab
  document.getElementById(tabName).classList.add('active');
  
  // Add active class to clicked button
  event.target.classList.add('active');
}

function showStatus(message, isSuccess = true) {
  const statusEl = document.getElementById('statusMessage');
  statusEl.textContent = message;
  statusEl.className = `status-message ${isSuccess ? 'success' : 'error'}`;
  setTimeout(() => {
    statusEl.className = 'status-message';
  }, 4000);
}

function showLoading(show = true) {
  document.getElementById('loading').style.display = show ? 'block' : 'none';
}

// ============================================
// RENDER PRODUCT GRIDS
// ============================================

function renderProductGrids() {
  Object.entries(productCategories).forEach(([key, category]) => {
    const gridId = key + 'Grid';
    const gridElement = document.getElementById(gridId);
    
    if (!gridElement) return;
    
    gridElement.innerHTML = '';
    
    category.products.forEach(product => {
      const card = document.createElement('div');
      card.className = 'product-card';
      card.innerHTML = `
        <div class="product-name">${product}</div>
        <div class="price-input-group">
          <input type="number" class="price-input" placeholder="Price" min="0" data-product="${product}" data-category="${key}">
          <button class="update-btn" onclick="updateProductPrice('${product}', '${key}')">Update</button>
        </div>
      `;
      gridElement.appendChild(card);
    });
  });
}

// ============================================
// PRICE UPDATE FUNCTIONS
// ============================================

async function updateProductPrice(product, category) {
  const priceInput = document.querySelector(`input[data-product="${product}"][data-category="${category}"]`);
  const price = parseFloat(priceInput.value);
  
  if (!priceInput.value || price < 0) {
    showStatus('Please enter a valid price', false);
    return;
  }
  
  showLoading(true);
  
  try {
    const docRef = db.collection("prices").doc(category);
    const docSnap = await docRef.get();
    
    let pricesData = docSnap.exists ? docSnap.data() : {};
    pricesData[product] = price;
    
    await docRef.set(pricesData);
    
    showLoading(false);
    showStatus(`✅ ${product} price updated to ₹${price.toLocaleString('en-IN')}`);
    priceInput.value = '';
  } catch (error) {
    showLoading(false);
    showStatus(`Error updating price: ${error.message}`, false);
    console.error('Error:', error);
  }
}

async function updateAllProductsInCategory(category) {
  const bulkPriceInput = document.getElementById(category + 'BulkPrice');
  const price = parseFloat(bulkPriceInput.value);
  
  if (!bulkPriceInput.value || price < 0) {
    showStatus('Please enter a valid price', false);
    return;
  }
  
  showLoading(true);
  
  try {
    const categoryData = productCategories[category];
    const pricesData = {};
    
    // Create price object for all products in this category
    categoryData.products.forEach(product => {
      pricesData[product] = price;
    });
    
    // Update Firestore
    await db.collection("prices").doc(category).set(pricesData);
    
    showLoading(false);
    showStatus(`✅ All ${categoryData.name} prices updated to ₹${price.toLocaleString('en-IN')}`);
    bulkPriceInput.value = '';
  } catch (error) {
    showLoading(false);
    showStatus(`Error updating prices: ${error.message}`, false);
    console.error('Error:', error);
  }
}

// ============================================
// INITIALIZATION
// ============================================

// Render product grids when page loads
document.addEventListener('DOMContentLoaded', function() {
  renderProductGrids();
  console.log('Admin panel initialized');
});