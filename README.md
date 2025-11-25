# Project Management Tool (Trello Clone)

A full-stack project management application similar to Trello, built with React, Express, and MongoDB.

## 🚀 Features

### ✅ Implemented
- **User Authentication**
  - Register and Login with JWT
  - Password hashing with bcrypt
  - Protected routes
  - Session persistence

- **Dashboard**
  - View all your boards
  - Create new boards with custom colors
  - Beautiful grid layout

- **Board Management**
  - Create, view, and delete boards
  - Custom background colors
  - Access control (owner and members)

- **Lists & Cards**
  - Create lists within boards
  - Add cards to lists
  - Delete lists and cards
  - Clean, Trello-like interface

## 🛠️ Tech Stack

### Frontend
- **React** (Vite)
- **React Router** - Client-side routing
- **CSS Modules** - Scoped styling
- **Axios** - HTTP client

### Backend
- **Node.js** & **Express** - Server framework
- **MongoDB** & **Mongoose** - Database
- **JWT** - Authentication
- **bcrypt** - Password hashing

## 📦 Installation

### Prerequisites
- Node.js (v14+)
- MongoDB Atlas account (or local MongoDB)

### Setup

1. **Clone the repository**
   ```bash
   cd Project_Management_Tool
   ```

2. **Install server dependencies**
   ```bash
   cd server
   npm install
   ```

3. **Install client dependencies**
   ```bash
   cd ../client
   npm install
   ```

4. **Configure environment variables**
   
   Create `server/.env`:
   ```env
   PORT=5001
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   ```

5. **Run the application**

   Terminal 1 (Server):
   ```bash
   cd server
   npm run dev
   ```

   Terminal 2 (Client):
   ```bash
   cd client
   npm run dev
   ```

6. **Access the application**
   - Frontend: http://localhost:5173
   - Backend: http://localhost:5001

## 📁 Project Structure

```
Project_Management_Tool/
├── client/                 # React Frontend
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/          # Page components
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   └── Board.jsx
│   │   ├── context/        # React Context
│   │   │   └── AuthContext.jsx
│   │   ├── services/       # API services
│   │   │   └── api.js
│   │   └── App.jsx
│   └── vite.config.js      # Vite configuration with proxy
│
├── server/                 # Express Backend
│   ├── models/             # Mongoose models
│   │   ├── User.js
│   │   ├── Board.js
│   │   ├── List.js
│   │   └── Card.js
│   ├── controllers/        # Route controllers
│   │   ├── authController.js
│   │   ├── boardController.js
│   │   ├── listController.js
│   │   └── cardController.js
│   ├── routes/             # API routes
│   │   ├── authRoutes.js
│   │   ├── boardRoutes.js
│   │   ├── listRoutes.js
│   │   └── cardRoutes.js
│   ├── middleware/         # Custom middleware
│   │   └── authMiddleware.js
│   ├── index.js            # Server entry point
│   └── .env                # Environment variables
│
└── README.md
```

## 🔑 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Boards
- `GET /api/boards` - Get all boards (protected)
- `POST /api/boards` - Create board (protected)
- `GET /api/boards/:id` - Get board details (protected)
- `PUT /api/boards/:id` - Update board (protected)
- `DELETE /api/boards/:id` - Delete board (protected)

### Lists
- `POST /api/boards/:boardId/lists` - Create list (protected)
- `PUT /api/:id` - Update list (protected)
- `DELETE /api/:id` - Delete list (protected)

### Cards
- `POST /api/lists/:listId/cards` - Create card (protected)
- `PUT /api/cards/:id` - Update card (protected)
- `DELETE /api/cards/:id` - Delete card (protected)

## 🎨 Features Showcase

### Authentication
- Secure login and registration
- JWT-based sessions
- Password encryption

### Dashboard
- Grid view of all boards
- Create board modal with color picker
- 8 beautiful color options

### Board View
- Horizontal scrolling lists
- Add/delete lists
- Add/delete cards
- Clean, modern UI

## 🔮 Future Enhancements

- Drag-and-drop for cards and lists
- Card details modal (description, comments, labels, due dates)
- Team collaboration and permissions
- Real-time notifications
- File attachments
- Activity log
- Search functionality

## 👨‍💻 Development

### Available Scripts

**Server:**
- `npm run dev` - Start development server with nodemon

**Client:**
- `npm run dev` - Start Vite development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 📝 Notes

- Server runs on port **5001** (port 5000 is used by macOS AirPlay)
- Vite proxy configured to forward `/api` requests to backend
- MongoDB Atlas recommended for database (free tier available)
- All routes except `/login` and `/register` are protected

## 🤝 Contributing

This is a learning project. Feel free to fork and experiment!

## 📄 License

MIT

---

**Built with ❤️ using React, Express, and MongoDB**
