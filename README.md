# Money Manager - Backend API

RESTful API for the Money Manager application built with Node.js, Express, and MongoDB.

## 🚀 Features

- **Transaction Management**: CRUD operations with 12-hour edit restriction
- **Dashboard Analytics**: Weekly, monthly, and yearly aggregations
- **Category Summary**: Breakdown by income/expense categories
- **Account Management**: Account transfers and balance tracking
- **Advanced Filtering**: Filter transactions by multiple criteria

## 🛠️ Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **CORS** - Cross-origin resource sharing

## 📦 Installation

```bash
# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Update .env with your MongoDB connection string
PORT=5000
MONGODB_URI=mongodb://localhost:27017/money-manager
NODE_ENV=development
```

## 🗄️ MongoDB Setup

### Local MongoDB
```bash
# Install MongoDB locally or use Docker
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

### MongoDB Atlas (Recommended for Production)
1. Create account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Get connection string
4. Update `MONGODB_URI` in `.env`

## 🏃 Running Locally

```bash
# Development mode (with nodemon)
npm run dev

# Production mode
npm start
```

## 📡 API Endpoints

### Transactions

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/transactions` | Get all transactions (with filters) |
| GET | `/api/transactions/:id` | Get single transaction |
| POST | `/api/transactions` | Create new transaction |
| PUT | `/api/transactions/:id` | Update transaction (12-hour limit) |
| DELETE | `/api/transactions/:id` | Delete transaction |

**Query Parameters for GET /api/transactions:**
- `type` - Filter by income/expense
- `category` - Filter by category
- `division` - Filter by personal/office
- `startDate` - Filter from date
- `endDate` - Filter to date
- `limit` - Limit number of results

**Request Body for POST/PUT:**
```json
{
  "type": "expense",
  "amount": 500,
  "category": "food",
  "division": "personal",
  "description": "Lunch at restaurant",
  "date": "2026-01-29T10:00:00"
}
```

### Dashboard

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/dashboard/weekly` | Weekly income/expense data |
| GET | `/api/dashboard/monthly` | Monthly income/expense data |
| GET | `/api/dashboard/yearly` | Yearly income/expense data |
| GET | `/api/dashboard/summary` | Category-wise summary |

### Accounts

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/accounts` | Get all accounts |
| POST | `/api/accounts/transfer` | Transfer between accounts |

**Request Body for Transfer:**
```json
{
  "fromAccountId": "account_id_1",
  "toAccountId": "account_id_2",
  "amount": 1000
}
```

## 📁 Project Structure

```
├── controllers/           # Business logic
│   ├── accountController.js
│   ├── dashboardController.js
│   └── transactionController.js
├── models/               # Database models
│   ├── Account.js
│   └── Transaction.js
├── routes/               # API routes
│   ├── accounts.js
│   ├── dashboard.js
│   └── transactions.js
├── .env                  # Environment variables
├── .gitignore
├── package.json
└── server.js             # Entry point
```

## 🌐 Deployment

### Render.com (Recommended)

1. Push code to GitHub
2. Create new Web Service on Render
3. Connect GitHub repository
4. Set environment variables:
   - `MONGODB_URI`: Your MongoDB Atlas connection string
   - `NODE_ENV`: production
5. Deploy

### Railway

1. Push code to GitHub
2. Create new project on Railway
3. Connect GitHub repository
4. Add MongoDB plugin or use Atlas
5. Set environment variables
6. Deploy

### Heroku

```bash
# Login to Heroku
heroku login

# Create app
heroku create money-manager-api

# Set environment variables
heroku config:set MONGODB_URI=<your-mongodb-uri>
heroku config:set NODE_ENV=production

# Deploy
git push heroku main
```

## 🔒 Business Rules

### 12-Hour Edit Restriction
Transactions can only be edited within 12 hours of creation. After 12 hours, the PUT endpoint will return a 403 error.

### Data Validation
- Transaction type must be 'income' or 'expense'
- Amount must be a positive number
- Category is required
- Division defaults to 'personal' if not specified

## 🧪 Testing

```bash
# Test health endpoint
curl http://localhost:5000/health

# Test create transaction
curl -X POST http://localhost:5000/api/transactions \
  -H "Content-Type: application/json" \
  -d '{"type":"expense","amount":100,"category":"food"}'
```

## 📄 License

ISC

## 👨‍💻 Author

Created for HCL GUVI Hackathon Round 2
