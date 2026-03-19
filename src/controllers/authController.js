const jwt = require('jsonwebtoken');
const User = require('../models/User');

const authController = {
  // POST /auth/login
  async login(req, res, next) {
    try {
      const { username, password } = req.body;

      // Проверка наличия логина и пароля
      if (!username || !password) {
        return res.status(400).json({
          status: 'error',
          message: 'Логин и пароль обязательны'
        });
      }

      // Поиск пользователя
      const user = await User.findByUsername(username);
      if (!user) {
        return res.status(401).json({
          status: 'error',
          message: 'Неверный логин или пароль'
        });
      }

      // Проверка пароля
      const isValid = await User.validatePassword(user, password);
      if (!isValid) {
        return res.status(401).json({
          status: 'error',
          message: 'Неверный логин или пароль'
        });
      }

      // Генерация JWT токена
      const token = jwt.sign(
        { userId: user.id, username: user.username },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN }
      );

      res.json({
        status: 'success',
        message: 'Успешная авторизация',
        data: {
          token,
          user: {
            id: user.id,
            username: user.username
          }
        }
      });
    } catch (error) {
      next(error);
    }
  },

  // POST /auth/logout
  async logout(req, res) {
    // Для JWT достаточно просто ответить успехом
    res.json({
      status: 'success',
      message: 'Выход выполнен успешно'
    });
  }
};
module.exports = authController;