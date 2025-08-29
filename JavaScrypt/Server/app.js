require('dotenv').config(); // 👈 MUST BE FIRST

const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const helmet = require('helmet');

const sequelize = require('./config/db');
const userRouter = require('./routers/user.Router');
const tourRouter = require('./routers/tour.Router');
const errorsMiddleware = require('./middlewares/error.middleware');

const app = express();
app.use(express.json());

// Inject Sequelize into every request
app.use((req, res, next) => {
  req.db = sequelize;
  next();
});

// CORS
const allowedOrigins = ['http://localhost:5173', 'http://localhost:3200'];
app.use(
  cors({
    credentials: true,
    origin: function (origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error('Not allowed by CORS'));
      }
    },
  })
);

app.use(cookieParser());
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
  })
);

// Routes
app.use('/api/v1/users', userRouter);
app.use('/api/v1/tours', tourRouter);

// Error handling
app.use(errorsMiddleware);

module.exports = app;
