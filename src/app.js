const express = require('express');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/authRoutes');
const movieRoutes = require('./routes/movieRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/auth', authRoutes);
app.use('/movies', movieRoutes);

// Базовый маршрут
app.get('/', (req, res) => {
  res.json({ message: 'Movie API работает' });
});

// ⚠️ Обработка 405 для существующих маршрутов с неподдерживаемыми методами
app.use('/auth', (req, res, next) => {
  if (req.method !== 'POST') {
    return res.status(405).json({
      status: 'error',
      message: `Метод ${req.method} не поддерживается для /auth. Доступные методы: POST`
    });
  }
  next();
});

// ⚠️ Обработка 404 для несуществующих маршрутов
app.use((req, res) => {
  res.status(404).json({
    status: 'error',
    message: `Маршрут ${req.method} ${req.originalUrl} не найден`
  });
});

// Обработчик ошибок
app.use(errorHandler);

module.exports = app;