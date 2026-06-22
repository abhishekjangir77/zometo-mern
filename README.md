# Zometo 🔥

A full-stack food delivery app built with MERN stack, inspired by Zomato with a TikTok-style video feed.

## Features
- 🎥 TikTok/Instagram style video reels feed
- 👤 User & Food Partner authentication (JWT)
- ❤️ Like & 🔖 Save food items
- 🏪 Food partner profile & store page
- 📱 Mobile-first design
- 🌙 Dark mode support

## Tech Stack

### Frontend
- React + Vite
- Tailwind CSS
- Axios
- React Router DOM

### Backend
- Node.js
- Express.js
- MongoDB + Mongoose
- JWT Authentication
- ImageKit (video storage)
- Multer (file upload)

## Project Structure
\`\`\`
zometo-mern/
├── frontend/          # React app
│   ├── src/
│   │   ├── pages/     # All pages
│   │   ├── routes/    # App routes
│   │   └── main.jsx
└── backend/           # Express app
    ├── src/
    │   ├── controller/
    │   ├── model/
    │   ├── routes/
    │   └── middleware/
    └── server.js
\`\`\`

## Setup & Installation

### Backend
\`\`\`bash
cd backend
npm install
npm run dev
\`\`\`

### Frontend
\`\`\`bash
cd frontend
npm install
npm run dev
\`\`\`

## Environment Variables

### Backend `.env`
\`\`\`
MONGODB_URI=your_mongodb_uri
JWT_SECRET=your_jwt_secret
IMAGEKIT_PUBLIC_KEY=your_imagekit_public_key
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
IMAGEKIT_URL=your_imagekit_url
\`\`\`

## Screenshots
Coming soon...

## Author
**Abhishek Jangir**
- GitHub: [@abhishekjangir77](https://github.com/abhishekjangir77)