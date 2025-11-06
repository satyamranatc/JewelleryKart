# Jewelry Shop — Full-Stack CRUD (React + Express + MySQL)

This is a simple full‑stack CRUD application for managing jewelry products. It features a React frontend and an Express backend connected to a MySQL database.

## 🔧 Tech Stack
**Frontend**
- React + Vite
- React Router
- Axios
- Tailwind CSS

**Backend**
- Node.js + Express
- MySQL (via `mysql2`)
- ES Modules

## 📁 Project Structure
```
./
├── frontend/                 # React app (Vite)
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── ProductCard.jsx
│   │   │   └── ProductForm.jsx
│   │   └── pages/
│   │       ├── Home.jsx
│   │       ├── Products.jsx
│   │       └── Admin.jsx
│   └── package.json
├── backend/                  # Express API
│   ├── config/dbConfig.js    # MySQL pool + schema ensure
│   ├── models/productModel.js
│   ├── controllers/productController.js
│   ├── routes/productRoutes.js
│   └── server.js
└── README.md
```

## 🗄️ Database
- Default DB name: `jewelry_shop`
- The backend will auto‑create the `products` table if it’s missing.

Table schema used:
```
products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  type VARCHAR(100) NOT NULL,
  price FLOAT NOT NULL,
  quantity INT NOT NULL,
  description TEXT,
  image_url VARCHAR(1024)
)
```

## 🔑 Environment Variables (backend)
Create a `.env` in `backend/` (values shown are defaults if omitted):
```
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=satyamrana
DB_NAME=jewelry_shop
```

Note: You can change `DB_PASSWORD` to your local MySQL root password.

## 🚀 Running the App
Open two terminals.

1) Backend
```bash
cd backend
npm install
npm run dev
```

2) Frontend
```bash
cd frontend
npm install
npm run dev
```

Default URLs:
- Frontend: http://localhost:5173
- Backend:  http://localhost:5000

Optional (frontend): set `VITE_API_URL` in `frontend/.env` to point to your backend (default is `http://localhost:5000`).

## 📡 REST API Endpoints
Base URL: `http://localhost:5000/api/products`

- GET `/` — list all products
- GET `/:id` — get product by id
- POST `/` — create product
  - body: `{ name, type, price, quantity, description?, image_url? }`
- PUT `/:id` — update product
  - body: `{ name, type, price, quantity, description?, image_url? }`
- DELETE `/:id` — delete product

## 🖥️ Frontend Pages
- `/` — Home with welcome and “View Products” CTA
- `/products` — Products grid with search and type filter
- `/admin` — Admin CRUD (add, inline edit, delete)

## 🔎 Notes
- Backend uses `mysql2` (your version may show as `^3.15.3`).
- CORS is enabled for `http://localhost:5173`.
