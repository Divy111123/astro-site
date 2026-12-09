# 🌟 Astro by Ramar | Astrology Consultation & Horoscope Booking Platform

A luxurious, modern, fully responsive Vedic and Tamil astrology consultation and Jathagam booking web application created for **Astro by Ramar**.

---

## 🔮 Key Features

### 1. Luxurious Astrology Design & Aesthetic
- **Color Palette:** Deep emerald green (`#061a13`), royal gold (`#e6c875`), obsidian black (`#030b08`), and warm ivory cream (`#faf7ef`).
- **Celestial Visuals:** Twinkling HTML5 canvas starfield, traditional South Indian 12-house Rasi Chakra (Kundali) wheel, Navagraha motifs, and subtle golden glowing glassmorphic elements.
- **Responsive:** Mobile-first architecture tested on mobile phones, tablets, laptops, and ultra-wide screens.

### 2. Dynamic English & தமிழ் (Tamil) Language Switcher
- Instantly switch language anytime from the top navigation bar.
- Changes the entire website dynamically:
  - Navigation links
  - Hero titles and taglines
  - About Ramar Guruji heritage story
  - All 6 Astrology Services with Tamil terminology
  - 4-Step booking roadmap
  - Special opening offer card
  - 2-Hour Appointment booking form fields, placeholders, and error messages
  - Payment checkout modal
  - Verified booking confirmation receipt
  - Testimonials & FAQs
  - Admin dashboard labels

### 3. Special Opening Offer Pricing
- **Regular Price:** ₹499
- **Opening Offer Price:** **₹299** (**₹200 OFF**)
- **Duration:** Exactly **2 Hours** per consultation session.
- **Scope:** Dedicated to **One Jathagam** per booking.
- Prominently highlighted in gold across the hero, promotional banner, pricing card, booking summary, and confirmation receipt.

### 4. Appointment Booking System & Strict Slot Rules
- **2-Hour Appointments:** Each slot is strictly 2 hours (e.g. `09:00 AM - 11:00 AM`, `11:30 AM - 01:30 PM`, `02:30 PM - 04:30 PM`, `05:00 PM - 07:00 PM`, `07:30 PM - 09:30 PM`).
- **Server-Side Slot Conflict Protection:** Overlapping bookings are blocked by the database layer. Once a slot is confirmed or held during active checkout, it is immediately marked as `Booked` and disabled for other users.
- **Customer Birth Details Fields:**
  1. Full Name
  2. Mobile / WhatsApp Number (10 digits)
  3. Email Address (optional)
  4. Preferred Consultation Language (Tamil / English)
  5. Date of Birth
  6. Time of Birth (with AM/PM and accuracy notice for Lagna calculation)
  7. Place of Birth (with one-click quick city selection for Tamil Nadu cities)
  8. Gender (optional)
  9. Consultation Date
  10. Available 2-Hour Time Slot
  11. Specific Questions / Concerns (optional)

### 5. Secure Payment Integration
- Integration ready for **Razorpay** (UPI, GPay, PhonePe, Paytm, Debit/Credit Cards, Net Banking).
- **HMAC SHA-256 Signature Verification:** Server strictly checks payment authenticity before confirming. Bookings remain in `PENDING` state until cleared.
- **Deterministic Sandbox Verification Simulator:** Built-in cryptographic testing simulator allows complete end-to-end checkout demonstration without requiring active bank keys upfront.

### 6. Booking Confirmation & Customer Support
- Celebratory gold confetti animation on verified booking.
- Displays:
  - Unique Booking Reference ID (e.g. `ABR-202611-XXXX`)
  - Customer Full Name & Mobile
  - Consultation Date & 2-Hour Time Slot
  - Selected Language
  - Customer Birth Details summary
  - Verified Payment Status: `VERIFIED & CONFIRMED (₹299 PAID)`
- **One-Click WhatsApp Integration:** Opens WhatsApp directly with a prefilled message containing the Booking Reference, Name, and appointment timing.
- **Print / Save Receipt Button:** Clean formatted consultation slip.

### 7. Secure Administrator Dashboard
Access via the Shield icon in the navigation bar or footer.
- **Admin Login:** Default credentials:
  - **Username:** `admin@astrobyramar.com`
  - **Password:** `RamarAstro@2026`
- **Dashboard Capabilities:**
  - **Overview Metrics:** Total Bookings, Confirmed Bookings, Pending Bookings, Total Revenue (₹), Today's Scheduled Consultations.
  - **Bookings Management:** Search, filter by payment/appointment status, view full customer birth details (DOB, Time, Place of Birth, Questions), update consultation status, add Google Meet link and consultation notes.
  - **2-Hour Slots Controller:** Add custom 2-hour appointment slots, toggle slot availability on/off, or delete slots.
  - **Date Blocker:** Block inauspicious days, solar/lunar eclipses, temple festival days, or personal leave.
  - **Pricing & Offer Settings:** Live toggle for the Special Opening Offer (e.g. toggle ₹299 offer on/off) and customize regular and offer prices.

---

## 🛠️ Technology Stack

- **Frontend:** React 18, Vite, Tailwind CSS, Lucide React Icons, Canvas Confetti.
- **Backend:** Node.js, Express.js, CORS, Dotenv, JSON Web Tokens (JWT), Bcrypt.js, Razorpay SDK.
- **Database:** Atomic persistent JSON Relational Engine with mutex locks, slot conflict prevention, and transactions (zero external database setup required, easy migration to PostgreSQL).

---

## 🚀 Installation & Running Instructions

### Prerequisites
- Node.js (v18 or higher recommended, tested on Node v24)
- npm (v9 or higher)

### Quick Start (Production Server)

```bash
# 1. Install root & server dependencies (if not already installed)
cd server
npm install

# 2. Build the frontend client
cd ../client
npm install
npm run build

# 3. Start the application
cd ..
npm start
```

Open your browser and navigate to:
**`http://localhost:5000`**

The Express server serves the full API and the frontend application together on port 5000.

---

### Development Mode (Concurrent Live Reload)

To run frontend and backend in development mode with hot module replacement:

1. **Start the backend server:**
   ```bash
   cd server
   npm run dev
   ```
   (Runs on `http://localhost:5000`)

2. **In a second terminal, start Vite dev server:**
   ```bash
   cd client
   npm run dev
   ```
   (Runs on `http://localhost:5173` with automatic API proxying to port 5000)

---

### Docker Deployment

Build and run the entire full-stack application in a single container (with persistent database volume):

```bash
# Option 1: Using Docker Compose (Recommended)
docker compose up -d --build

# Option 2: Using Docker CLI directly
docker build -t astro-by-ramar .
docker run -d -p 5000:5000 --env-file server/.env -v astro_data:/app/server/data --name astro-by-ramar astro-by-ramar
```

The containerized app will be available at **`http://localhost:5000`** with health checks at `/api/health`.

---

## ⚙️ Environment Variables

Create or edit `server/.env`:

```env
PORT=5000
NODE_ENV=development
JWT_SECRET=astro_ramar_super_secret_jwt_key_2026_vedic_divine
RAZORPAY_KEY_ID=rzp_test_astroRamar9921
RAZORPAY_KEY_SECRET=secret_test_astroRamarKey_9921
ADMIN_USERNAME=admin@astrobyramar.com
ADMIN_PASSWORD=RamarAstro@2026
```

---

## 🔒 Security & Privacy Notes

- All customer birth details (DOB, Time of Birth, Place of Birth) are stored securely on the backend and only accessible to authenticated administrators.
- Payment secrets (`RAZORPAY_KEY_SECRET`) and JWT signing keys are kept strictly on the server and never exposed to the client.
- Strict server-side HMAC SHA-256 signature verification guarantees that unpaid or tampered bookings can never be marked as confirmed.
