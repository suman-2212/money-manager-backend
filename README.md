# 💰 Money Manager - Backend API

RESTful API backend for the Money Manager application built with Node.js, Express, and MongoDB.

## 🌟 Features

- ✅ RESTful API architecture
- ✅ MongoDB database with Mongoose ODM
- ✅ Transaction management
- ✅ Dashboard analytics
- ✅ Account management
- ✅ CORS enabled
- ✅ Environment-based configuration

## 🚀 Live API

**Backend API**: [https://money-manager-backend-jz8w.onrender.com](https://money-manager-backend-jz8w.onrender.com)

## 🛠️ Tech Stack

- **Node.js** - Runtime environment
- **Express 5** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variables

## 📦 Installation

```bash
# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Configure environment variables
MONGODB_URI=your_mongodb_connection_string
PORT=5000
NODE_ENV=development

# Start server
npm start

# Development mode with auto-reload
npm run dev
```

## 🌐 Deployment (Render)

1. Create a **Web Service** on Render
2. Connect this repository
3. Configure:
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Environment Variables**:
     - `MONGODB_URI` - MongoDB connection string
     - `NODE_ENV` - `production`

## 📁 Project Structure

```
├── controllers/          # Request handlers
│   ├── accountController.js
│   ├── dashboardController.js
│   └── transactionController.js
├── models/              # Database models
│   ├── Account.js
│   └── Transaction.js
├── routes/              # API routes
│   ├── accounts.js
│   ├── dashboard.js
│   └── transactions.js
├── server.js            # Entry point
├── package.json
└── .env.example
```

## 🎯 API Endpoints

### Transactions
```
GET    /api/transactions       - Get all transactions
GET    /api/transactions/:id   - Get transaction by ID
POST   /api/transactions       - Create new transaction
PUT    /api/transactions/:id   - Update transaction
DELETE /api/transactions/:id   - Delete transaction
```

### Dashboard
```
GET /api/dashboard/summary  - Get financial summary
GET /api/dashboard/monthly  - Get monthly data
GET /api/dashboard/weekly   - Get weekly data
GET /api/dashboard/yearly   - Get yearly data
```

### Accounts
```
GET  /api/accounts          - Get all accounts
POST /api/accounts/transfer - Transfer between accounts
```

## 📊 Database Models

### Transaction Model
```javascript
{
  type: String,        // 'income' or 'expense'
  amount: Number,
  category: String,
  description: String,
  date: Date,
  account: String
}
```

### Account Model
```javascript
{
  name: String,
  balance: Number,
  type: String
}
```

## 🔧 Environment Variables

```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/money-manager
PORT=5000
NODE_ENV=production
```

## 🔒 CORS Configuration

CORS is enabled for all origins in development. For production, configure specific origins in `server.js`.

## 👨‍💻 Author

**Suman** - [@suman-2212](https://github.com/suman-2212)

## 📝 License

MIT License
