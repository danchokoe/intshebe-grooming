# Intshebe Grooming E-Commerce Site

A modern, premium e-commerce website for Intshebe Grooming products with integrated South African payment gateways.

## Features

- ✨ Modern, animated UI with smooth transitions
- 🛒 Full shopping cart functionality
- 💳 Multiple SA payment gateway support (PayFast, Yoco, PayGate, Ozow, Peach Payments)
- 📱 Fully responsive design
- 🎨 Premium brand aesthetic with gold accents
- 🔒 Secure checkout process
- ⚙️ Admin panel for payment gateway configuration
- 🤖 AI-powered grooming advisor

## Product

**Intshebe Beard Butter** - R259.00
- Premium beard conditioning butter
- Natural ingredients (Shea Butter, Cocoa Butter, Argan Oil)
- 60g tin

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Add Product Images

Save the following images in the `public` folder:

- `public/logo.png` or `public/logo.jpg` - The Intshebe circular logo
- `public/team.png` or `public/team.jpg` - Team illustration
- `public/product-butter.jpg` - Main product image (beard butter tin)

### 3. Configure Payment Gateways

1. Run the development server
2. Click the Settings icon in the navbar (or visit `/admin`)
3. Enable your preferred payment gateway(s)
4. Enter your API credentials from the payment provider
5. Toggle test mode for testing
6. Save changes

### 4. Run Development Server
```bash
npm run dev
```

Visit `http://localhost:3000`

### 5. Build for Production
```bash
npm run build
npm run preview
```

## Payment Gateway Setup

### PayFast (Default)
1. Sign up at [payfast.co.za](https://www.payfast.co.za)
2. Get your Merchant ID and Merchant Key
3. Generate a passphrase in your PayFast dashboard
4. Enter credentials in admin panel

### Yoco
1. Sign up at [yoco.com](https://www.yoco.com)
2. Get API keys from dashboard
3. Enter in admin panel

### PayGate
1. Sign up at [paygate.co.za](https://www.paygate.co.za)
2. Get PayGate ID and Encryption Key
3. Enter in admin panel

### Ozow
1. Sign up at [ozow.com](https://www.ozow.com)
2. Get Site Code, Private Key, and API Key
3. Enter in admin panel

### Peach Payments
1. Sign up at [peachpayments.com](https://www.peachpayments.com)
2. Get Entity ID and Access Token
3. Enter in admin panel

## Admin Access

Visit `/admin` or click the Settings icon in the navbar to access the payment gateway configuration panel.

## Tech Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS (via inline styles)
- Lucide Icons
- Google Gemini AI

## Project Structure

```
├── components/
│   ├── AdminPanel.tsx       # Payment gateway configuration
│   ├── Checkout.tsx         # Checkout flow
│   ├── CartDrawer.tsx       # Shopping cart
│   ├── ProductList.tsx      # Product showcase
│   ├── Navbar.tsx           # Navigation
│   ├── Hero.tsx             # Hero section
│   ├── BrandStory.tsx       # About section
│   ├── Team.tsx             # Team section
│   ├── Footer.tsx           # Footer
│   ├── Preloader.tsx        # Loading screen
│   └── AiAdvisor.tsx        # AI chat assistant
├── context/
│   └── CartContext.tsx      # Cart state management
├── constants.ts             # Products & payment gateways
├── types.ts                 # TypeScript types
└── App.tsx                  # Main app component
```

## Environment Variables

Create a `.env.local` file:

```env
VITE_GEMINI_API_KEY=your_gemini_api_key_here
```

## License

© 2024 Intshebe Grooming. All rights reserved.
