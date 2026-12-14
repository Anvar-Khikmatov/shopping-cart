# Velora Eyewear
 
A responsive eyewear store built with React. Browse sunglasses, pick a quantity, add items to the cart, and review the order total.
 
**Live demo:** [CLICK HERE](https://velora-shop-puce.vercel.app/)
 
## Features
 
- Product collection loaded from the DummyJSON API
- Quantity selector on each product before adding to the cart
- Adding the same product again raises the existing cart line
- Plus and minus buttons in the cart change each line on its own
- Remove one item or clear the whole cart
- Cart badge, item count, and order total calculated from one cart array
- Home, Collection, Cart, and About pages
- Active link styling in the navigation bar
- Layout adapts to mobile, tablet, and desktop, with a content max width on large screens
 
## Tech Stack
 
- React 19
- Vite 8
- Tailwind CSS v4
- React Router (hash router)
- React Icons
- DummyJSON API
 

 
## Project Structure
 
```
src/
├── assets
├── components
│   ├── Footer.jsx
│   ├── HeroSlider.jsx
│   ├── Nav.jsx
│   ├── ProductDetail.jsx
│   └── WhySection.jsx
├── pages
│   ├── About.jsx
│   ├── Cart.jsx
│   ├── Collection.jsx
│   └── Home.jsx
├── CartContext.jsx
├── contentData.jsx
├── index.css
├── Layout.jsx
├── main.jsx
├── route.jsx
└── ScrollToTop.jsx
```
 
## Run Locally
 
```bash
git clone https://github.com/Anvar-Khikmatov/shopping-cart.git
cd shopping-cart
npm install
npm run dev
```
 
Build for production:
 
```bash
npm run build
npm run preview
```

 