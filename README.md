# MongoDB Grid Table CRUD Application

A full-stack CRUD application featuring a data grid table connected to MongoDB, built with React and Express.

## Features

- Full CRUD operations (Create, Read, Update, Delete)
- Interactive data grid table
- Real-time updates
- MongoDB Memory Server for local development (no MongoDB installation required)
- Modern React UI with Vite
- RESTful API with Express
- Responsive design

## Tech Stack

### Frontend
- React 18
- Vite
- Axios for API calls
- CSS3 for styling

### Backend
- Node.js
- Express.js
- MongoDB with MongoDB Memory Server
- CORS enabled

## Project Structure

```
mongo_db_emulator/
├── backend/
│   ├── config/
│   │   └── database.js       # MongoDB connection setup
│   ├── models/
│   │   └── Item.js           # Item model with CRUD methods
│   ├── routes/
│   │   └── items.js          # API routes
│   ├── .env                  # Environment variables
│   ├── server.js             # Express server
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── DataGrid.jsx  # Grid table component
│   │   │   ├── DataGrid.css
│   │   │   ├── ItemForm.jsx  # Create/Edit form
│   │   │   └── ItemForm.css
│   │   ├── services/
│   │   │   └── api.js        # API service
│   │   ├── App.jsx           # Main app component
│   │   ├── App.css
│   │   ├── main.jsx          # Entry point
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── package.json              # Root package.json
└── README.md
```

## Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Quick Start

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd mongo_db_emulator
   ```

2. **Install dependencies**
   ```bash
   npm run install:all
   ```
   Or install manually:
   ```bash
   npm install
   cd backend && npm install
   cd ../frontend && npm install
   ```

3. **Start the development servers**
   ```bash
   npm run dev
   ```
   This will start both backend and frontend concurrently.

   Or start them separately:
   ```bash
   # Terminal 1 - Backend (port 5000)
   npm run dev:backend

   # Terminal 2 - Frontend (port 3000)
   npm run dev:frontend
   ```

4. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000/api
   - Health Check: http://localhost:5000/api/health

## API Endpoints

### Items CRUD

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/items` | Get all items |
| GET | `/api/items/:id` | Get single item |
| POST | `/api/items` | Create new item |
| PUT | `/api/items/:id` | Update item |
| DELETE | `/api/items/:id` | Delete item |
| DELETE | `/api/items` | Delete all items |

### Example Item Schema

```json
{
  "name": "Product Name",
  "description": "Product description",
  "price": 99.99,
  "quantity": 10,
  "category": "Electronics",
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z"
}
```

## Usage

### Creating an Item
1. Fill out the form on the left side
2. Click "Create" button
3. The item will appear in the grid table

### Editing an Item
1. Click the edit (✏️) button on any row
2. The form will populate with the item's data
3. Modify the fields
4. Click "Update" to save changes

### Deleting an Item
1. Click the delete (🗑️) button on any row
2. Confirm the deletion in the popup
3. The item will be removed from the grid

## Configuration

### Backend Environment Variables

Edit `backend/.env`:

```env
PORT=5000
NODE_ENV=development
USE_MEMORY_DB=true
# For real MongoDB:
# USE_MEMORY_DB=false
# MONGODB_URI=mongodb://localhost:27017/gridcrud
```

### Using Real MongoDB

If you want to use a real MongoDB instance instead of the memory server:

1. Install and run MongoDB locally or use MongoDB Atlas
2. Update `backend/.env`:
   ```env
   USE_MEMORY_DB=false
   MONGODB_URI=mongodb://localhost:27017/gridcrud
   ```
3. Restart the backend server

## Development

### Available Scripts

#### Root Level
- `npm run dev` - Start both frontend and backend
- `npm run dev:backend` - Start backend only
- `npm run dev:frontend` - Start frontend only
- `npm run build` - Build frontend for production
- `npm start` - Start backend in production mode

#### Backend
- `npm run dev` - Start with nodemon (auto-reload)
- `npm start` - Start in production mode

#### Frontend
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Features Breakdown

### Frontend Features
- Responsive grid table
- Create/Edit form with validation
- Real-time CRUD operations
- Error handling with user-friendly messages
- Loading states
- Confirmation dialogs for deletions
- Clean and modern UI

### Backend Features
- RESTful API design
- MongoDB integration
- MongoDB Memory Server for easy development
- CORS enabled for cross-origin requests
- Error handling
- Graceful shutdown
- Environment-based configuration

## Troubleshooting

### Port Already in Use
If port 5000 or 3000 is already in use, you can change them:
- Backend: Edit `PORT` in `backend/.env`
- Frontend: Edit `server.port` in `frontend/vite.config.js`

### MongoDB Connection Issues
If using real MongoDB and connection fails:
1. Ensure MongoDB is running: `mongod` or check your MongoDB service
2. Verify the connection string in `backend/.env`
3. Check MongoDB is accessible on the specified port

### Module Not Found Errors
If you encounter module errors:
```bash
# Clear node_modules and reinstall
rm -rf node_modules backend/node_modules frontend/node_modules
npm run install:all
```

## Future Enhancements

- [ ] Pagination for large datasets
- [ ] Sorting and filtering
- [ ] Search functionality
- [ ] Export to CSV/Excel
- [ ] Bulk operations
- [ ] User authentication
- [ ] Field validation
- [ ] Image upload support
- [ ] Dark mode

## License

ISC

## Author

Your Name

---

Built with ❤️ using React, Express, and MongoDB
