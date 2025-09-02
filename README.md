# 🚀 Zerodha Trading Platform

A modern, full-stack trading platform built with React, Node.js, and MongoDB. Features a responsive frontend website, real-time trading dashboard, and robust backend API.

## ✨ Features

### Frontend Website
- 🎨 Modern, responsive design with enhanced CSS
- 📱 Mobile-friendly interface
- 🔐 User authentication (Login/Signup)
- 📊 Product showcase and pricing information
- 🎯 Landing pages for different sections

### Trading Dashboard
- 📈 Real-time portfolio tracking
- 💹 Interactive charts and graphs
- 📋 Holdings, positions, and orders management
- 🎛️ Buy/Sell action windows with modern UI
- 📊 Material-UI components integration

### Backend API
- 🔧 RESTful API with Express.js
- 🗄️ MongoDB database integration
- 🔒 Authentication endpoints
- 📊 Data models for holdings, positions, orders
- 🌐 CORS enabled for cross-origin requests

## 🛠️ Tech Stack

- **Frontend**: React 18, React Router, CSS3
- **Dashboard**: React 18, Material-UI, Chart.js
- **Backend**: Node.js, Express.js, MongoDB, Mongoose
- **Database**: MongoDB
- **Styling**: Modern CSS with CSS Variables, Flexbox, Grid

## 🏃‍♂️ Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm (v6 or higher)
- MongoDB (local or cloud instance)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Ritesh0829/Trading-Platform-.git
   cd Trading-Platform-
   ```

2. **Install all dependencies**
   ```bash
   npm run install-all
   ```

3. **Set up environment variables**
   Create a `.env` file in the `backend` directory:
   ```env
   PORT=3002
   MONGO_URL=mongodb://localhost:27017/zerodha-trading
   ```

4. **Start all services**
   
   **Option 1: Using PowerShell script (Windows)**
   ```powershell
   .\start-all.ps1
   ```
   
   **Option 2: Using npm scripts**
   ```bash
   npm run dev
   ```
   
   **Option 3: Start services individually**
   ```bash
   # Terminal 1 - Backend
   npm run backend
   
   # Terminal 2 - Frontend
   npm run frontend
   
   # Terminal 3 - Dashboard
   npm run dashboard
   ```

## 🌐 Application URLs

- **Frontend Website**: http://localhost:3000
- **Trading Dashboard**: http://localhost:3001
- **Backend API**: http://localhost:3002

## 📁 Project Structure

```
Zerodha-main/
├── backend/                 # Node.js API server
│   ├── model/              # Database models
│   ├── schemas/            # Mongoose schemas
│   ├── index.js            # Main server file
│   └── package.json        # Backend dependencies
├── frontend/               # React landing website
│   ├── src/
│   │   ├── landing_page/   # Landing page components
│   │   ├── index.css       # Enhanced global styles
│   │   └── index.js        # Main React entry
│   └── package.json        # Frontend dependencies
├── dashboard/              # React trading dashboard
│   ├── src/
│   │   ├── components/     # Dashboard components
│   │   ├── index.css       # Dashboard styles
│   │   └── index.js        # Dashboard entry
│   └── package.json        # Dashboard dependencies
├── data/                   # MongoDB data directory
├── start-all.ps1          # PowerShell startup script
├── package.json           # Root package configuration
└── README.md              # This file
```

## 🎨 Enhanced UI Features

### Modern CSS Enhancements
- CSS Custom Properties (Variables) for consistent theming
- Smooth animations and transitions
- Modern button styles with hover effects
- Enhanced cards and components
- Responsive grid system
- Professional color palette

### Component Improvements
- **Navbar**: Clean, modern navigation with proper hover states
- **Hero Section**: Eye-catching gradient background with animations
- **Buttons**: Modern design with shadows and hover effects
- **Forms**: Clean input fields with focus states
- **Dashboard**: Professional trading interface with Material-UI

## 🔧 API Endpoints

### Authentication
- `POST /signup` - User registration
- `POST /login` - User login

### Trading Data
- `GET /allHoldings` - Get user holdings
- `GET /allPositions` - Get user positions
- `POST /newOrder` - Place new order

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Inspired by Zerodha's clean and modern design
- Built with modern web development best practices
- Enhanced with professional UI/UX patterns

## 🐛 Issues & Support

If you encounter any issues or have questions, please [open an issue](https://github.com/Ritesh0829/Trading-Platform-/issues) on GitHub.

---

**Happy Trading! 📈💰**# Online-Trading-Platform
