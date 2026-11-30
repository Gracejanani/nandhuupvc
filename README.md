# 🏠 Nandhu PVC Works - Website

**Add Value to Your Home** | Premium PVC & UPVC Interior Solutions in Salem

## ✨ Features

- Modern, responsive single-page website
- 7 service sections with detailed descriptions
- Image gallery with category filters
- Contact form with backend API + email notifications
- WhatsApp integration (floating button + per-service enquiry)
- Click-to-call buttons
- Animated counters and scroll animations (AOS)
- Google Maps embed
- SEO optimized with meta tags
- Tamil + English address support
- Mobile-first responsive design

## 📁 Project Structure

```
nandhu-pvc-works/
├── server.js              # Express.js backend server
├── package.json           # Node.js dependencies
├── .env.example           # Environment variables template
├── .gitignore
├── README.md
└── public/                # Static frontend files
    ├── index.html          # Main HTML page
    ├── css/
    │   └── style.css       # Complete stylesheet
    ├── js/
    │   └── main.js         # Frontend JavaScript
    └── images/             # Place your images here
        └── (add your project photos)
```

## 🚀 Quick Start

### 1. Install Node.js
Download from [nodejs.org](https://nodejs.org/) (LTS version recommended).

### 2. Install Dependencies
```bash
cd nandhu-pvc-works
npm install
```

### 3. Setup Environment (Optional - for email notifications)
```bash
cp .env.example .env
# Edit .env with your email credentials
```

### 4. Start the Server
```bash
npm start
```

Visit **http://localhost:3000** in your browser.

## 📸 Adding Your Images

Replace the placeholder icons in the gallery and services sections with your actual project photos:

1. Add your images to the `/public/images/` folder
2. In `index.html`, replace `<div class="img-placeholder">...</div>` with:
   ```html
   <img src="/images/your-image-name.jpg" alt="Description" loading="lazy">
   ```
3. Also replace `<div class="gallery-placeholder">...</div>` with:
   ```html
   <img src="/images/your-gallery-image.jpg" alt="Description" loading="lazy">
   ```

### Recommended image sizes:
- Service cards: **600x400px** (landscape)
- Gallery items: **800x600px** (landscape)
- Hero background (optional): **1920x1080px**

## 🗺️ Google Maps

Replace the map iframe `src` in the contact section with your actual Google Maps embed URL:

1. Go to [Google Maps](https://maps.google.com)
2. Search for your business location
3. Click **Share** → **Embed a map**
4. Copy the iframe `src` URL
5. Replace it in `index.html`

## 📧 Email Setup (Optional)

To receive contact form submissions via email:

1. Copy `.env.example` to `.env`
2. For Gmail:
   - Enable 2-Factor Authentication
   - Create an App Password at https://myaccount.google.com/apppasswords
   - Use the app password as `SMTP_PASS`

## 🌐 Deployment Options

### Option A: Railway / Render / Heroku
1. Push code to GitHub
2. Connect to Railway/Render/Heroku
3. Set environment variables
4. Deploy!

### Option B: VPS (DigitalOcean, AWS, etc.)
```bash
# On server
git clone <your-repo>
cd nandhu-pvc-works
npm install
npm start
# Use PM2 for production: pm2 start server.js
```

### Option C: Static Hosting (Netlify, Vercel)
If you don't need the contact form backend:
1. Deploy only the `public/` folder
2. Use a third-party form service (Formspree, Google Forms)

## 📞 Contact Information
- **Phone:** 9159131523
- **WhatsApp:** 9042700012
- **Location:** Manakkattan Street, Siddhar Kovil Road, Sivathapuram, Salem - 636307

---

Made with ❤️ for Nandhu PVC Works, Salem
