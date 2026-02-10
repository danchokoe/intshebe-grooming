# Intshebe Grooming 🧔

Premium South African beard grooming e-commerce platform with AI-powered beard analysis.

![Intshebe Grooming](https://img.shields.io/badge/Status-Production%20Ready-success)
![React](https://img.shields.io/badge/React-19.2.4-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8.2-blue)
![Vite](https://img.shields.io/badge/Vite-6.2.0-purple)

## 🌟 Features

### E-Commerce Functionality
- **Product Catalog**: Premium beard oils, balms, washes, and grooming kits
- **Shopping Cart**: Real-time cart management with quantity controls
- **Checkout System**: Integrated payment gateway support (PayFast ready)
- **Order Tracking**: Track order status and delivery
- **Admin Panel**: Product and order management

### AI-Powered Beard Advisor 🤖
- **Image Analysis**: Upload beard photos for personalized analysis
- **Smart Recommendations**: AI suggests products based on beard condition
- **Grooming Tips**: Actionable advice for beard care
- **Powered by Google Gemini**: Advanced vision AI for accurate assessments

### Customer Experience
- **Responsive Design**: Optimized for mobile, tablet, and desktop
- **Dark Theme**: Elegant black and gold aesthetic
- **Smooth Animations**: Professional transitions and effects
- **FAQ & Support**: Comprehensive help resources
- **Privacy Compliant**: POPIA-compliant privacy policy

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- Gemini API key from [Google AI Studio](https://makersuite.google.com/app/apikey)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/danchokoe/intshebe-grooming.git
cd intshebe-grooming
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
```bash
cp .env.example .env.local
```

4. Add your Gemini API key to `.env.local`:
```
VITE_GEMINI_API_KEY=your_api_key_here
```

5. Start development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000)

## 📦 Build for Production

```bash
npm run build
npm run preview
```

## 🌐 Deployment

### AWS Amplify (Recommended)

1. **Connect Repository**
   - Go to [AWS Amplify Console](https://console.aws.amazon.com/amplify/)
   - Click "New app" → "Host web app"
   - Connect your GitHub account and select this repository

2. **Configure Environment Variables**
   - In Amplify Console → Environment Variables
   - Add: `VITE_GEMINI_API_KEY` with your API key

3. **Deploy**
   - Amplify auto-detects build settings from `amplify.yml`
   - Click "Save and deploy"

See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed instructions.

## 📁 Project Structure

```
intshebe-grooming/
├── components/          # React components
│   ├── AiAdvisor.tsx   # AI beard analysis chat
│   ├── ProductList.tsx # Product catalog
│   ├── CartDrawer.tsx  # Shopping cart
│   ├── Checkout.tsx    # Checkout flow
│   └── ...
├── services/           # API services
│   └── geminiService.ts # Gemini AI integration
├── context/            # React context
│   └── CartContext.tsx # Cart state management
├── public/             # Static assets
├── constants.ts        # Product data
├── types.ts           # TypeScript types
└── App.tsx            # Main app component
```

## 🛠️ Tech Stack

- **Frontend**: React 19, TypeScript
- **Build Tool**: Vite 6
- **Styling**: Tailwind CSS (via inline classes)
- **AI**: Google Gemini 2.0 Flash
- **Icons**: Lucide React
- **State Management**: React Context API

## 🎨 Key Components

### AI Beard Advisor
Upload beard photos to receive:
- Beard health assessment
- Product recommendations
- Grooming tips

### Product Catalog
- Beard oils (Gold, Classic, Growth Serum)
- Balms and waxes
- Beard washes
- Grooming kits
- Tools and accessories

### Pages
- Home with hero section
- Product listings
- Brand story
- Team showcase
- FAQ
- Shipping & Returns
- Contact Us
- Privacy Policy
- Order Tracking

## 🔐 Security

- ✅ API keys stored in environment variables
- ✅ `.env.local` excluded from git
- ✅ POPIA-compliant privacy policy
- ✅ Secure payment gateway integration

## 📝 Environment Variables

Required environment variables:

```env
VITE_GEMINI_API_KEY=your_gemini_api_key
```

## 🤝 Contributing

This is a private commercial project. For inquiries, contact:
- **Developer**: Dan Chokoe - [danchokoe.co.za](https://danchokoe.co.za)
- **Agency**: Woke Owl - [wokeowl.co.za](https://wokeowl.co.za)

## 📄 License

Proprietary - All rights reserved by Intshebe Grooming

## 🙏 Acknowledgments

- Developed by [Woke Owl](https://wokeowl.co.za)
- Crafted by [Dan Chokoe](https://danchokoe.co.za)
- AI powered by Google Gemini

## 📞 Support

For support or inquiries:
- Email: info@danchokoe.co.za
- Website: [danchokoe.co.za](https://danchokoe.co.za)

---

**Repository**: [github.com/danchokoe/intshebe-grooming](https://github.com/danchokoe/intshebe-grooming)

Made with ❤️ in South Africa
