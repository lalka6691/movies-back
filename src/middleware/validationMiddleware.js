const { body, param } = require('express-validator');

const movieValidation = {
  create: [
    body('title')
      .notEmpty().withMessage('Название фильма обязательно')
      .isString().withMessage('Название должно быть строкой')
      .isLength({ min: 2, max: 200 }).withMessage('Название должно быть от 2 до 200 символов'),
    
    body('director')
      .notEmpty().withMessage('Режиссер обязателен')
      .isString().withMessage('Имя режиссера должно быть строкой')
      .isLength({ min: 2, max: 100 }).withMessage('Имя режиссера должно быть от 2 до 100 символов'),
    
    body('releaseYear')
      .notEmpty().withMessage('Год выпуска обязателен')
      .isInt({ min: 1888, max: new Date().getFullYear() + 5 })
      .withMessage(`Год выпуска должен быть от 1888 до ${new Date().getFullYear() + 5}`),
    
    body('rating')
      .optional()
      .isFloat({ min: 0, max: 10 }).withMessage('Рейтинг должен быть от 0 до 10'),
    
    body('available')
      .optional()
      .isBoolean().withMessage('Поле available должно быть булевым значением')
  ],

  update: [
    body('title')
      .optional()
      .notEmpty().withMessage('Название не может быть пустым')
      .isString().withMessage('Название должно быть строкой')
      .isLength({ min: 2, max: 200 }).withMessage('Название должно быть от 2 до 200 символов'),
    
    body('director')
      .optional()
      .notEmpty().withMessage('Имя режиссера не может быть пустым')
      .isString().withMessage('Имя режиссера должно быть строкой')
      .isLength({ min: 2, max: 100 }).withMessage('Имя режиссера должно быть от 2 до 100 символов'),
    
    body('releaseYear')
      .optional()
      .isInt({ min: 1888, max: new Date().getFullYear() + 5 })
      .withMessage(`Год выпуска должен быть от 1888 до ${new Date().getFullYear() + 5}`),
    
    body('rating')
      .optional()
      .isFloat({ min: 0, max: 10 }).withMessage('Рейтинг должен быть от 0 до 10'),
    
    body('available')
      .optional()
      .isBoolean().withMessage('Поле available должно быть булевым значением')
  ],

  idParam: [
    param('id')
      .isInt({ min: 1 }).withMessage('ID должен быть положительным целым числом')
  ]
};

module.exports = movieValidation;