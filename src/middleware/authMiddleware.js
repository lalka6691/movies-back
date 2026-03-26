const jwt = require('jsonwebtoken');
const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const methodNotAllowed = require('../middleware/methodNotAllowed');

const authMiddleware = (req, res, next) => {
  try {
    // Получение токена из заголовка
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        status: 'error',
        message: 'Токен не предоставлен'
      });
    }

    const token = authHeader.split(' ')[1];

    // Проверка токена
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({
        status: 'error',
        message: 'Срок действия токена истек'
      });
    }
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({
        status: 'error',
        message: 'Недействительный токен'
      });
    }
    next(error);
  }
};

module.exports = authMiddleware;