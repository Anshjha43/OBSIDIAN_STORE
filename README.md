# Obsidian

**Obsidian** is a premium e-commerce platform built with the MERN stack. Designed with a "quiet luxury" aesthetic, it provides a seamless shopping experience for buyers and a comprehensive dashboard for sellers to manage their collections.

## ✨ Features

### For Buyers
- **Curated Collections:** Browse a luxury product catalog with stunning imagery and micro-interactions.
- **Cart & Checkout:** Intuitive cart management with secure payment processing powered by **Razorpay**.
- **User Authentication:** Secure login and registration (JWT & Google OAuth).
- **Responsive Design:** A flawless experience across desktop, tablet, and mobile devices.

### For Sellers
- **Seller Dashboard:** A dedicated space to manage your storefront.
- **Product Management:** Easily list new products and manage inventory.
- **Variant Tracking:** Advanced support for managing product variants (sizes, colors, etc.) and individual stock levels.
- **Media Uploads:** Seamless image uploading for product galleries via **ImageKit**.

## 🛠️ Technology Stack

**Frontend:**
- [React](https://reactjs.org/) (Vite)
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [Redux Toolkit](https://redux-toolkit.js.org/) for state management
- [React Router](https://reactrouter.com/) for navigation

**Backend:**
- [Node.js](https://nodejs.org/) & [Express.js](https://expressjs.com/)
- [MongoDB](https://www.mongodb.com/) with Mongoose for data modeling
- [JWT](https://jwt.io/) & [Passport.js](http://www.passportjs.org/) for Authentication
- [Razorpay](https://razorpay.com/) for payments
- [ImageKit](https://imagekit.io/) for image hosting

**Infrastructure:**
- Docker & Docker Compose for containerized development environments.

## 🚀 Getting Started

### Prerequisites
Make sure you have the following installed on your machine:
- Node.js (v18+)
- MongoDB (or a MongoDB Atlas connection string)
- Docker (optional, for containerized setup)

### Environment Variables
You will need to set up `.env` files in both the `Frontend` and `Backend` directories. 

**Backend (`Backend/.env`)**
```env
PORT=3000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
RAZORPAY_KEY_ID=your_razorpay_key
RAZORPAY_KEY_SECRET=your_razorpay_secret
IMAGEKIT_PUBLIC_KEY=your_imagekit_public_key
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
IMAGEKIT_URL_ENDPOINT=your_imagekit_url_endpoint
```

**Frontend (`Frontend/.env`)**
```env
VITE_API_URL=http://localhost:3000
```

### Running Locally (Without Docker)

1. **Install dependencies for Backend:**
   ```bash
   cd Backend
   npm install
   ```
2. **Start the Backend server:**
   ```bash
   npm run dev
   ```
3. **Install dependencies for Frontend:**
   ```bash
   cd ../Frontend
   npm install
   ```
4. **Start the Frontend development server:**
   ```bash
   npm run dev
   ```

### Running with Docker

You can easily spin up the entire application (Frontend, Backend, and MongoDB) using Docker Compose:

```bash
docker-compose up --build
```

## 📝 License

© 2026 Obsidian. All Rights Reserved.
