# Real-Time Price Management System - Setup Guide

## Overview
Your marketplace now has a fully functional admin panel with real-time price management for all products (Cars & Motorcycles). Prices are stored in Firebase Firestore and synchronize instantly across all product pages.

## System Architecture

### Files Created/Updated:

1. **admin.html** - Enhanced admin dashboard with tabbed interface
2. **admin.js** - Admin panel logic with Firebase integration
3. **priceSync.js** - Shared library for real-time price synchronization
4. **Updated Product Pages:**
   - bmw.html
   - ducati.html
   - kawasaki.html
   - skoda.html

## Firebase Setup Instructions

### Step 1: Create Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project" and name it (e.g., "BrandNexus")
3. Enable Google Analytics (optional)
4. Click "Create project"

### Step 2: Enable Firestore Database
1. In Firebase Console, go to "Build" → "Firestore Database"
2. Click "Create database"
3. Select "Start in production mode"
4. Choose a location close to your users (e.g., asia-south1 for India)
5. Click "Create"

### Step 3: Get Firebase Config
1. In Firebase Console, click the **gear icon** (⚙️) in the left sidebar → **"Project settings"**
2. Scroll down to **"Your apps"** section
3. Click the **`</>` (Web)** button to add a web app
4. Enter an app nickname (e.g., "BrandNexus Web App")
5. **IMPORTANT**: Check the box for **"Also set up Firebase Hosting"** (optional but recommended)
6. Click **"Register app"**
7. **Copy the entire firebaseConfig object** that appears in the code snippet

**Exact Location**: Firebase Console → Project Settings → Your apps → Web app (</>) → firebaseConfig object

**What it looks like:**
```javascript
const firebaseConfig = {
  apiKey: "AIzaSyBxxxxxxxxxxxxxxxxxxxxxxxxx",
  authDomain: "brandnexus-12345.firebaseapp.com",
  projectId: "brandnexus-12345",
  storageBucket: "brandnexus-12345.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:xxxxxxxxxxxxxxxxxx"
};
```

**Alternative Method (if you already have a web app):**
1. Go to Firebase Console → Project Settings
2. In "Your apps" section, click on your existing web app
3. The firebaseConfig will be displayed there
4. Copy it directly

**Don't have a web app yet?**
- Click the "</>" button in "Your apps" section
- Follow the setup wizard
- Copy the config after registration

### Step 4: Update Firebase Configuration

Replace YOUR_API_KEY, YOUR_PROJECT_ID, etc. in:
- **priceSync.js** (lines 4-12)
- **admin.js** (lines 16-24)

Example (after obtaining your config):
```javascript
const firebaseConfig = {
  apiKey: "AIzaSyBxxxxxxxxxxxxxxxxxxxxxxxxx",
  authDomain: "brandnexus-12345.firebaseapp.com",
  projectId: "brandnexus-12345",
  storageBucket: "brandnexus-12345.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:xxxxxxxxxxxxxxxxxx"
};
```

### Step 5: Set Firestore Security Rules

1. Go to Firestore → "Rules"
2. Replace the default rules with:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /prices/{document=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

This allows:
- ✅ Anyone can READ prices (for product pages)
- ✅ Authenticated users can WRITE prices (for admin panel)

### Step 6: Set Up Authentication (Optional but Recommended)

For production, enable authentication for admin panel:

1. Go to "Authentication" → "Sign-in method"
2. Enable "Email/Password"
3. Add admin users in "Users" tab
4. Update priceSync.js and admin.js to check authentication before allowing writes

## How to Use

### For Admin Users (Updating Prices):

1. **Open Admin Panel**: Navigate to `admin.html`
2. **Choose Category**: Select "Cars", "Motorcycles", or "Food" tab
3. **Update Individual Prices**:
   - Enter the new price in the input field
   - Click "Update" button
   - Success message will appear
4. **Bulk Update Prices**:
   - Enter a price in the "Quick Update" section
   - Click "Update All [Brand]" button
   - All products in that category will be updated instantly

### Price Updates Flow:

```
Admin Panel (admin.html)
    ↓
Updates Firebase Firestore (prices collection)
    ↓
Real-time listener triggered on product pages
    ↓
Prices updated instantly on BMW/Ducati/Kawasaki/Skoda pages
```

## Data Structure in Firestore

Each category has a document with product names as keys:

```
collection: "prices"
├── doc: "bmw"
│   ├── "BMW 1 Series (E81)": 5500000
│   ├── "BMW 1 Series (E82)": 7200000
│   └── ...
├── doc: "ducati"
│   ├── "Ducati 24 Horas": 14000000
│   ├── "Ducati 50 Scrambler": 5500000
│   └── ...
├── doc: "kawasaki"
├── doc: "skoda"
└── doc: "food"
```

## Features

✅ **Real-time Price Sync** - Changes instantly reflect on all product pages
✅ **Individual Product Updates** - Update each product separately
✅ **Bulk Updates** - Update all products in a category at once
✅ **Multiple Categories** - Manage Cars, Motorcycles, and Food products
✅ **Beautiful UI** - Modern, responsive admin dashboard
✅ **Status Messages** - Immediate feedback on successful/failed updates
✅ **Mobile Friendly** - Works on all devices

## Troubleshooting

### Prices Not Updating?
1. Check browser console (F12) for errors
2. Verify Firebase config is correct
3. Ensure Firestore database is initialized
4. Check network tab for API calls

### Admin Panel Not Loading?
1. Verify priceSync.js is in the same directory
2. Check browser console for Firebase initialization errors
3. Ensure `<script src="priceSync.js"></script>` is loaded

### Updates Not Showing on Product Pages?
1. Clear browser cache
2. Verify product names exactly match in admin.html and product pages
3. Check Firestore to confirm prices were saved
4. Verify product pages have Firebase scripts loaded

## API Reference

### priceSync.js Functions:

```javascript
// Initialize price sync for a category
initPriceSync(categoryName, itemsList)

// Get current price for an item
getPrice(categoryName, itemName, defaultPrice)

// Get formatted price string
formatPrice(price)

// Update single price element
updatePriceElement(elementId, categoryName, itemName, defaultPrice)

// Batch update multiple elements
batchUpdatePrices(updateMap)

// Monitor price changes
observePrices(categoryName, callback)
```

## Security Notes

1. **Production Mode**: Set specific Firestore rules for admin authentication
2. **API Key**: Use web-specific API keys, not server keys
3. **CORS**: Firebase handles CORS automatically for web apps
4. **Sensitive Data**: Don't expose API keys in public repositories

## Support

For issues with:
- **Firebase**: Visit [Firebase Docs](https://firebase.google.com/docs)
- **Real-time Updates**: Check Firestore documentation on listeners
- **Authentication**: Implement using Firebase Auth module

## Next Steps

1. ✅ Set up Firebase project
2. ✅ Configure security rules
3. ✅ Update config in priceSync.js and admin.js
4. ✅ Test admin panel with one price update
5. ✅ Verify price appears on product page
6. ✅ Deploy to production

---

**Created**: March 22, 2026
**System**: Real-Time Price Management for BrandNexus Marketplace
