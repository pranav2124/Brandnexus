/**
 * Firebase Database Initialization Helper
 * This file can be used to initialize sample price data in Firestore
 * 
 * How to use:
 * 1. Run this in your browser console at admin.html after Firebase is configured
 * 2. Call: initializeSamplePrices()
 * 
 * This will populate your Firestore with sample data for all categories
 */

// Sample price data for all products
const SAMPLE_PRICES = {
  bmw: {
    "BMW 1 Series (E81)": 5500000,
    "BMW 1 Series (E82)": 7200000,
    "BMW 1 Series (E87)": 9500000,
    "BMW 1 Series (E88)": 14000000,
    "BMW 1 Series (F20)": 14000000,
    "BMW 1 Series (F21)": 14000000,
    "BMW 1 Series (F40)": 14000000,
    "BMW 1 Series (F52)": 14000000,
    "BMW 1 Series (F70)": 14000000,
    "BMW 1 Series (MCoupe)": 14000000,
    "BMW 2 Series (1600-2)": 14000000,
    "BMW 2 Series (Active Tourer)": 14000000,
    "BMW 2 Series (F22)": 14000000,
    "BMW 2 Series (F23)": 14000000,
    "BMW 2 Series (G42)": 14000000,
    "BMW 2 Series (Gran Coupe)": 14000000,
    "BMW 2 Series (Gran Tourer)": 14000000,
    "BMW X1": 12000000,
    "BMW X3": 22000000,
    "BMW X5": 12000000,
    "BMW X6": 19000000,
    "BMW X7": 22000000,
    "BMW M2": 12000000,
    "BMW M3": 13000000,
    "BMW M4": 17000000,
    "BMW M5": 19000000,
    "BMW M6": 22000000,
    "BMW i3": 3000000,
    "BMW i4": 7200000,
    "BMW i7": 20000000,
    "BMW i8": 26000000,
    "BMW Z3": 20000000,
    "BMW Z4 E85": 12000000
  },
  
  ducati: {
    "Ducati 24 Horas": 14000000,
    "Ducati 50 Scrambler": 5500000,
    "Ducati 60": 7200000,
    "Ducati 60 Sport": 9500000,
    "Ducati 65 Sport": 14000000,
    "Ducati 98": 14000000,
    "Ducati 100 Scrambler": 14000000,
    "Ducati 125 Scrambler": 14000000,
    "Ducati 125TS": 14000000,
    "Ducati 239 Mark3": 14000000,
    "Ducati 250GT": 14000000,
    "Ducati 250 Mark3": 14000000,
    "Ducati 250 Scrambler": 14000000,
    "Ducati 350 Mark3": 14000000,
    "Ducati 350 Scrambler": 5500000,
    "Ducati 450 Mark3": 7200000,
    "Ducati 450RT": 9500000,
    "Ducati 450 Scrambler": 14000000,
    "Ducati 999": 14000000,
    "Ducati Diavel": 14000000,
    "Ducati Monster1200": 14000000,
    "Ducati Multistrada V2": 14000000,
    "Ducati Multistrada V4": 14000000
  },
  
  kawasaki: {
    "Kawasaki Eliminator 500": 5500000,
    "Kawasaki KLX230R": 7200000,
    "Kawasaki KLX250": 9500000,
    "Kawasaki KLX300R": 14000000,
    "Kawasaki Ninaja650": 14000000,
    "Kawasaki Ninja 1000": 14000000,
    "Kawasaki Ninja 300": 14000000,
    "Kawasaki Ninja H2": 14000000,
    "Kawasaki Ninja H2R": 14000000,
    "Kawasaki Vulcan 1700 Voyager": 14000000,
    "Kawasaki ZX6R": 14000000
  },
  
  skoda: {
    "Skoda Kushaq": 1200000,
    "Skoda Kylaq": 1500000,
    "Skoda Superb 2015": 2200000
  }
};

/**
 * Initialize sample prices in Firestore
 */
async function initializeSamplePrices() {
  if (typeof db === 'undefined') {
    alert('Firebase is not initialized. Please ensure priceSync.js is loaded and Firebase is configured.');
    return;
  }

  console.log('🚀 Starting to initialize sample prices...');
  
  try {
    for (const [category, prices] of Object.entries(SAMPLE_PRICES)) {
      console.log(`📝 Initializing ${category}...`);
      
      await db.collection('prices').doc(category).set(prices);
      
      console.log(`✅ ${category} initialized with ${Object.keys(prices).length} products`);
    }
    
    console.log('🎉 All sample prices initialized successfully!');
    alert('✅ Sample prices have been initialized in Firestore!\n\nYou can now:\n1. Check prices updating on product pages\n2. Update prices from admin.html\n3. Verify real-time sync');
    
  } catch (error) {
    console.error('❌ Error initializing prices:', error);
    alert('Error: ' + error.message);
  }
}

/**
 * Clear all prices from Firestore (for testing)
 */
async function clearAllPrices() {
  if (typeof db === 'undefined') {
    alert('Firebase is not initialized.');
    return;
  }

  if (!confirm('⚠️ This will delete ALL price data. Continue?')) {
    return;
  }

  try {
    for (const category of Object.keys(SAMPLE_PRICES)) {
      await db.collection('prices').doc(category).delete();
    }
    alert('✅ All prices cleared');
  } catch (error) {
    alert('Error: ' + error.message);
  }
}

/**
 * Display current prices from Firestore
 */
async function displayCurrentPrices() {
  if (typeof db === 'undefined') {
    alert('Firebase is not initialized.');
    return;
  }

  try {
    for (const category of Object.keys(SAMPLE_PRICES)) {
      const doc = await db.collection('prices').doc(category).get();
      if (doc.exists) {
        console.log(`\n${category.toUpperCase()}:`, doc.data());
      } else {
        console.log(`${category}: No data found`);
      }
    }
  } catch (error) {
    alert('Error: ' + error.message);
  }
}

console.log('📊 Price Initialization Helper Loaded');
console.log('Available commands:');
console.log('  • initializeSamplePrices() - Load sample data');
console.log('  • displayCurrentPrices() - Show current prices');
console.log('  • clearAllPrices() - Delete all prices (testing only)');
