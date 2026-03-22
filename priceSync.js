// ============================================
// FIREBASE CONFIGURATION FOR PRICE SYNC
// ============================================
const firebaseConfig = {
    apiKey: "AIzaSyArZt0cubx5IZ7TUHaMqHaw7GDPCymogJU",
    authDomain: "brandnexus-6921f.firebaseapp.com",
    projectId: "brandnexus-6921f",
    storageBucket: "brandnexus-6921f.firebasestorage.app",
    messagingSenderId: "651917659052",
    appId: "1:651917659052:web:1a6a9266677b8d82b7c809",
    measurementId: "G-K3SFKWF3BB"
  };

// Initialize Firebase
const app = firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

// ============================================
// PRICE SYNC FUNCTIONS
// ============================================

// Global store for prices
let priceCache = {};

/**
 * Initialize real-time price sync for a specific category
 * @param {string} categoryName - The category name (e.g., 'bmw', 'ducati')
 * @param {string} elementId - ID of the element to update with prices
 * @param {array} itemsList - List of items to update prices for
 */
function initPriceSync(categoryName, itemsList) {
  // Set up real-time listener
  db.collection("prices").doc(categoryName).onSnapshot((doc) => {
    if (doc.exists) {
      priceCache[categoryName] = doc.data();
      updatePricesInDOM(itemsList);
    } else {
      console.log(`No price data found for ${categoryName}`);
    }
  }, (error) => {
    console.error("Error fetching prices:", error);
  });
}

/**
 * Get price for a specific item
 * @param {string} categoryName - The category name
 * @param {string} itemName - The item name
 * @returns {number} - The price or the default price from item data
 */
function getPrice(categoryName, itemName, defaultPrice) {
  if (priceCache[categoryName] && priceCache[categoryName][itemName] !== undefined) {
    return priceCache[categoryName][itemName];
  }
  return defaultPrice;
}

/**
 * Update all prices in DOM
 * @param {array} itemsList - List of items with their data
 */
function updatePricesInDOM(itemsList) {
  itemsList.forEach(item => {
    // Find all price elements for this item
    const priceElements = document.querySelectorAll(`[data-product="${item.name}"]`);
    priceElements.forEach(el => {
      el.textContent = '₹' + getPrice('bmw', item.name, item.price).toLocaleString('en-IN');
    });
  });
}

/**
 * Format price with Indian numbering system
 * @param {number} price - The price to format
 * @returns {string} - Formatted price string
 */
function formatPrice(price) {
  return '₹' + price.toLocaleString('en-IN');
}

/**
 * Update a single price element
 * @param {string} elementId - ID of the element to update
 * @param {string} categoryName - The category name
 * @param {string} itemName - The item name
 * @param {number} defaultPrice - Default price if not in Firestore
 */
function updatePriceElement(elementId, categoryName, itemName, defaultPrice) {
  const price = getPrice(categoryName, itemName, defaultPrice);
  const element = document.getElementById(elementId);
  if (element) {
    element.textContent = formatPrice(price);
  }
}

/**
 * Batch update multiple price elements
 * @param {object} updateMap - Map of elementId to {category, itemName, defaultPrice}
 */
function batchUpdatePrices(updateMap) {
  Object.entries(updateMap).forEach(([elementId, config]) => {
    updatePriceElement(elementId, config.category, config.itemName, config.defaultPrice);
  });
}

/**
 * Create a price observer for dynamic price updates
 * @param {string} categoryName - The category name
 * @param {function} callback - Callback function when prices update
 */
function observePrices(categoryName, callback) {
  db.collection("prices").doc(categoryName).onSnapshot((doc) => {
    if (doc.exists) {
      priceCache[categoryName] = doc.data();
      callback(doc.data());
    }
  }, (error) => {
    console.error("Error observing prices:", error);
  });
}

console.log('Price Sync Library Loaded - Ready for real-time price updates');
