# 🛒 SkyMart - E-Commerce Website

SkyMart is a modern and responsive e-commerce web application built using React.js, Vite, Tailwind CSS, and JavaScript.

The project includes user authentication, product browsing, search and category filtering, product sorting, cart management, and user-specific cart data using LocalStorage.

---

## 🚀 Live Demo

https://sky-mart-nine-blush.vercel.app/

---

## 📸 Features

### 🏠 Home Page
- Modern responsive landing page
- Hero section
- Featured products
- Top-rated products
- New arrivals
- Shop by category
- Responsive navigation
- Footer section

### 🛍️ Products
Products are fetched from the Fake Store API.

Each product displays:
- Product image
- Product title
- Product category
- Product price
- Product rating
- Add to Cart button

### 🔎 Search
- Search products by title
- Real-time product search
- Search works together with category filtering

### 🏷️ Category Filtering
Products can be filtered by:
- All Products
- Electronics
- Jewellery
- Men's Clothing
- Women's Clothing

Users can also click a category directly from the Home page to view products from that category.

### 💰 Product Sorting
Products can be sorted by:
- Featured
- Price: Low to High
- Price: High to Low

### 🛒 Shopping Cart
- Add products to cart
- Increase product quantity
- Decrease product quantity
- Automatically remove product when quantity reaches zero
- Remove individual products
- Clear entire cart
- Calculate total cart value
- Display total cart item count
- Cart drawer
- Checkout/order placement functionality

### 👤 Authentication
- User registration
- User login
- User logout
- Display logged-in user's name
- Authentication state using React Context API
- Login state stored in LocalStorage

### 💾 LocalStorage
LocalStorage is used to persist application data.

It stores:
- Registered users
- Logged-in user
- User-specific cart data

Each user has their own cart. For example:

```text
cartItems-user1@gmail.com
cartItems-user2@gmail.com
```
---

## 🛠️ Technologies Used

- React.js
- Vite
- JavaScript
- HTML5
- CSS3
- Tailwind CSS
- React Router
- Axios
- React Icons
- React Toastify
- React Context API
- LocalStorage
- Fake Store API

---

## 📂 Project Structure

```text
src/
│
├── components/
│   ├── AboutContent.jsx
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── ProductCard.jsx
│   ├── FeaturedProducts.jsx
│   ├── FeaturedPanels.jsx
│   ├── CategoryCard.jsx
│   ├── Categories.jsx
│   ├── ShopHeader.jsx
│   ├── CartDrawer.jsx
│   ├── Stats.jsx
│   └── Footer.jsx
│
├── context/
│   ├── AuthContext.jsx
│   ├── CartContext.jsx
│   └── StoreContext.jsx
│
├── pages/
│   ├── HomePage.jsx
│   ├── ShopPage.jsx
│   ├── LoginPage.jsx
│   ├── RegisterPage.jsx
│   └── AboutPage.jsx
│
├── routes/
│   ├── AppRoutes.jsx
│   ├── ProtectedRoutes.jsx
│   
├── config/
│   └── axiosInstance.js
│
├── App.jsx
├── main.jsx
└── index.css
```
---

## 🔌 API

This project uses the [Fake Store API](https://fakestoreapi.com/) to fetch product and category data.

**Products**
```
GET /products
```

**Categories**
```
GET /products/categories
```

The API provides:
- Product information
- Product images
- Prices
- Categories
- Ratings

---

## 🧠 State Management

The project uses React Context API for global state management.

### AuthContext
Handles:
- Registered users
- Logged-in user
- Authentication state
- Login state
- Logout state

### CartContext
Handles:
- Cart items
- Add to cart
- Increase quantity
- Decrease quantity
- Remove item
- Clear cart
- Cart total
- Cart item count
- Cart drawer state

### StoreContext
Handles:
- Products
- Categories
- Loading state
- Search
- Category filtering
- Product sorting
- Filtered products

---

## 👥 User-Specific Cart

SkyMart stores cart data separately for each logged-in user.

```
User A → cartItems-userA@gmail.com
User B → cartItems-userB@gmail.com
```

This means User A cannot see User B's cart. When User A logs out and User B logs in, User B sees their own cart. When User A logs in again, their previous cart is automatically restored.

---

## 📱 Responsive Design

The website is responsive and designed for:
- 📱 Mobile
- 📱 Tablet
- 💻 Laptop
- 🖥️ Desktop

---

## ⚙️ Installation

**1. Clone the repository**
```bash
git clone https://github.com/rutupatil34/SkyMart.git
```

**2. Open the project directory**
```bash
cd your-project-name
```

**3. Install dependencies**
```bash
npm install
```

**4. Start the development server**
```bash
npm run dev
```

The application will run on your local development server.

---

## 📦 Build for Production

Create a production build:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

---

## 🌐 Deployment

The project deployed using Vercel.

**Vercel Deployment**
1. Push the project to GitHub
2. Open Vercel
3. Import the GitHub repository
4. Select the Vite project
5. Deploy

---

## 🎯 Learning Outcomes

Through this project, I practiced and implemented:
- React component architecture
- React Hooks
- React Context API
- Global state management
- React Router
- Data routing
- API integration using Axios
- LocalStorage
- User authentication
- User-specific data management
- Shopping cart functionality
- Search functionality
- Category filtering
- Product sorting
- Responsive UI design
- Tailwind CSS
- Reusable components
- Toast notifications
- Vercel deployment

---

## 🚀 Future Improvements

Some features that can be added in the future:
- Product details page
- Wishlist functionality
- Order history
- User profile page
- Backend authentication
- Database integration
- Real payment gateway
- Product reviews
- Admin dashboard
- Product management

---

## 👨‍💻 Author

GitHub: https://github.com/rutupatil34

---

## ⭐ Support

If you like this project, consider giving it a ⭐ on GitHub.

---

## 📄 License

This project was created for learning and educational purposes.
