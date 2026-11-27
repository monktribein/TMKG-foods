# TMKG Foods UK - 3D Interactive 3-Tier Tiffin Experience
**TMKG Foods UK Private Limited**
**Address:** 48 Alfred Knight Way, Park Central, Birmingham, B15 2BH, United Kingdom  
**Phone / WhatsApp:** +44 7557 657304 / +44 121 643 8920  
**Business Model:** Indian Homestyle Tiffin Supply Agency (Doorstep Delivery & Store Pickup)

---

## 🌟 Highlights & Creative Features

Inspired by [GoCool Tiffin](https://gocooltiffin.com/) and elevated with modern WebGL / 3D technology:

1. **Interactive 3D Three.js Tiffin Box Visualizer**:
   - **Authentic 3-Tier Indian Dabba**: High-precision 3D stainless steel tiffin carrier with cylindrical tiers, stacking foot rings, side latches, domed lid, and arched carrying frame.
   - **Exploded / Unstacked View**: Click "Unstack / Inside View" to separate the 3 tiers vertically and release dynamic culinary steam particles, revealing realistic food textures inside each tier.
   - **Interactive Tier Focus**: Clicking Tier 1, Tier 2, or Tier 3 automatically adjusts camera target and updates the live nutrition and temperature breakdown.
   - **Finish Switcher**: Seamlessly toggle between **Signature Stainless Steel**, **Royal Brass Heritage**, and **Midnight Matte Eco Edition**.
   - **3D Sound Effects**: Synthesized metallic latch clinks and cart addition chimes using Web Audio API (with mute toggle).

2. **The "3 Tiffin Systems" (Plans & Subscriptions)**:
   - **Plan 1: Smart Daily Tiffin (£6.99)** — Student & office solo box (1 Main Curry + 4 Phulkas or Rice + Salad).
   - **Plan 2: Executive 3-Tier Dabba (£8.49 - Most Popular)** — The classic 3-box feast (2 Curries: Paneer + Seasonal Sabzi + 4 Phulkas + Basmati Rice + Dal Tadka + Salad).
   - **Plan 3: Royal Maharaja 3-Tier Feast (£10.99)** — Grand complete feast (Paneer Special + Seasonal Sabzi + 5 Ghee Phulkas + Dal Fry + Jeera Pulao + Samosa + 2 Gulab Jamuns).
   - Flexible pricing switcher for **Single Meal**, **5-Day Weekly (Mon-Fri, Save 8%)**, and **20-Day Monthly (Save 15%)**.

3. **Weekly Rotating Menu Schedule (Monday to Friday)**:
   - Day-by-day tabs (Monday, Tuesday, Wednesday, Thursday, Friday) auto-detecting today's weekday.
   - Lunch (11:30 AM - 2:30 PM) and Dinner (6:00 PM - 9:00 PM) service switchers with 100% Pure Vegetarian homestyle delicacies.

4. **Pickup vs Delivery Fulfillment Hub**:
   - **🏬 Store Pickup (100% Free)**: Convenient collection from **48 Alfred Knight Way, Park Central, Birmingham, B15 2BH** with ready-in-20-mins guarantee and direct Google Maps directions.
   - **🚚 Doorstep Delivery**: Real-time Birmingham postcode checker (Zones 1, 2, and 3: B1, B2, B3, B4, B5, B15, B16, B11, B12, B13, B17, B18, B19, B29, B30, etc.) with automatic free delivery on orders over £22.

5. **Instant WhatsApp Order + Online Checkout**:
   - Slide-out Cart Drawer with live item management (+/- qty).
   - **Instant WhatsApp Order**: 1-click generation of pre-formatted WhatsApp order message directed to `+44 7557 657304` detailing customer info, items, fulfillment choice, address, and total amount.
   - **Online Checkout**: Simulates order placement with unique tracking reference (`TMKG-XXXXXX`) and celebratory confetti.

6. **Custom 3-Tier Meal Builder**:
   - Allows fine-tuned selection of Rotis (Ghee Phulkas, Plain, Theplas, Parathas), Paneer Curries, Dry Sabzis, Dals, Rice, and special dietary instructions (Jain without onion/garlic).

---

## 🚀 How to Run Locally

You can run this project with any local HTTP server:

### Option A: Python (Built-in)
```bash
# In the FoodTifin project directory:
python -m http.server 8088
```
Then open `http://localhost:8088` in your browser.

### Option B: Node.js (npx serve)
```bash
npx serve .
```

### Option C: VS Code Live Server
Right-click `index.html` and select **"Open with Live Server"**.

---

## 📁 Project Structure

```
FoodTifin/
├── index.html              # Main single-page web app with Tailwind CSS & Three.js canvas
├── css/
│   └── styles.css          # Glassmorphism, animations, custom scrollbars, glowing badges
├── js/
│   ├── menu-data.js        # Company profile, 3 tiffin systems, weekly menus, Birmingham zones
│   ├── tiffin3d.js         # Three.js 3D stainless steel 3-tier dabba model & particle steam engine
│   └── app.js              # Application state, cart, postcode checker, WhatsApp checkout, Web Audio
└── README.md               # Documentation & setup guide
```

---

## 🏢 Company Profile
- **Company Name:** TMKG Foods UK Private Limited
- **Trading As:** TMKG Tiffin Express
- **Address:** 48 Alfred Knight Way, Park Central, Birmingham, B15 2BH
- **Hygiene Rating:** 5/5 Food Hygiene Certified (Birmingham City Council)
- **Dietary Standards:** 100% Pure Vegetarian, Jain & Swaminarayan options available upon request.
