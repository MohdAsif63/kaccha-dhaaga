# Kaccha Dhaaga – Women's Ethnic Wear E-Commerce Website

A full-stack e-commerce website developed for my friend's women's ethnic wear business, where customers can explore collections, view product details, read reviews, and place orders through a checkout form.

## Live Demo

[Visit Kaccha Dhaaga](https://kaccha-dhaaga.onrender.com/)

## Project Preview

| **Home Page** | **All Products** | **Product Details** |
|---|---|---|
| ![Home Page](Home.png) | ![All Products](AllProducts.png) | ![Product Details](Show.png) |

## About the Project

Kaccha Dhaaga is an e-commerce website created for a women's ethnic wear business. The main purpose of this project was to build a platform where customers can easily explore different clothing collections and view product information.

I worked on both frontend and backend development, including product management, user authentication, database operations, and responsive design.

## Features

- Responsive design for desktop, tablet, and mobile devices
- User registration and login functionality
- Admin panel to add, edit, and delete products
- Product categories and detailed product pages
- Customer review functionality
- Product availability and stock management
- Checkout form for placing orders
- Image upload and storage using Cloudinary

## Technologies Used

- Node.js
- Express.js
- MongoDB
- EJS
- HTML5
- CSS3
- Bootstrap
- JavaScript
- Passport.js
- Cloudinary

## Project Structure

```text
kaccha-dhaaga/
│
├── controllers/
├── models/
├── routes/
├── views/
├── public/
│   ├── css/
│   ├── js/
│   └── images/
│
├── init/
├── cloudConfig.js
├── app.js
├── package.json
├── package-lock.json
└── README.md
```

## Run Locally

1. Clone the repository:

```bash
git clone https://github.com/MohdAsif63/kaccha-dhaaga.git
```

2. Open the project folder:

```bash
cd kaccha-dhaaga
```

3. Install the required dependencies:

```bash
npm install
```

4. Create a `.env` file in the root directory and add your credentials:

```env
MONGO_URL=your_mongodb_connection_string
SECRET=your_session_secret

CLOUD_NAME=your_cloudinary_cloud_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret
```

5. Start the application:

```bash
npm start
```

6. Open your browser and visit:

```text
http://localhost:8080
```

**Note:** MongoDB and Cloudinary credentials are required to run the project. Do not share your actual credentials publicly.

## What I Learned

- Building a full-stack web application using Node.js and Express.js
- Working with MongoDB for database management
- Implementing authentication and authorization
- Creating CRUD operations for product management
- Handling image uploads using Cloudinary
- Designing responsive pages using Bootstrap and CSS

## Author

**Mohd Asif**

- GitHub: [MohdAsif63](https://github.com/MohdAsif63)
- LinkedIn: [Mohd Asif](https://www.linkedin.com/in/mohd-asif-developer/)
