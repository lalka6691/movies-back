const express = require('express');
const router = express.Router();
const movieController = require('../controllers/movieController');
const authMiddleware = require('../middleware/authMiddleware');
const movieValidation = require('../middleware/validationMiddleware');

// Все маршруты фильмов требуют авторизации
router.use(authMiddleware);

// GET /movies
router.get('/', movieController.getAll);

// GET /movies/:id
router.get('/:id', movieValidation.idParam, movieController.getById);

// POST /movies
router.post('/', movieValidation.create, movieController.create);

// PUT /movies/:id
router.put('/:id', movieValidation.idParam, movieValidation.update, movieController.update);

// PATCH /movies/:id
router.patch('/:id', movieValidation.idParam, movieValidation.update, movieController.partialUpdate);

// DELETE /movies/:id
router.delete('/:id', movieValidation.idParam, movieController.delete);

// Обработка неподдерживаемых методов
router.all('/:id', (req, res) => {
  res.status(405).json({
    status: 'error',
    message: `Метод ${req.method} не поддерживается`
  });
});

module.exports = router;