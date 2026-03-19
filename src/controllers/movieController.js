const Movie = require('../models/Movie');
const { validationResult } = require('express-validator');

const movieController = {
  // GET /movies
  async getAll(req, res, next) {
    try {
      const movies = await Movie.findAll();
      res.json({
        status: 'success',
        data: movies
      });
    } catch (error) {
      next(error);
    }
  },

  // GET /movies/:id
  async getById(req, res, next) {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({
          status: 'error',
          message: 'ID должен быть числом'
        });
      }

      const movie = await Movie.findById(id);
      if (!movie) {
        return res.status(404).json({
          status: 'error',
          message: `Фильм с ID ${id} не найден`
        });
      }

      res.json({
        status: 'success',
        data: movie
      });
    } catch (error) {
      next(error);
    }
  },

  // POST /movies
  async create(req, res, next) {
    try {
      // Проверка результатов валидации
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(422).json({
          status: 'error',
          message: 'Ошибка валидации',
          errors: errors.array()
        });
      }

      const movie = await Movie.create(req.body);
      res.status(201).json({
        status: 'success',
        data: movie
      });
    } catch (error) {
      next(error);
    }
  },

  // PUT /movies/:id
  async update(req, res, next) {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({
          status: 'error',
          message: 'ID должен быть числом'
        });
      }

      // Проверка существования фильма
      const existingMovie = await Movie.findById(id);
      if (!existingMovie) {
        return res.status(404).json({
          status: 'error',
          message: `Фильм с ID ${id} не найден`
        });
      }

      // Проверка валидации
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(422).json({
          status: 'error',
          message: 'Ошибка валидации',
          errors: errors.array()
        });
      }

      const movie = await Movie.update(id, req.body);
      res.json({
        status: 'success',
        data: movie
      });
    } catch (error) {
      next(error);
    }
  },

  // PATCH /movies/:id
  async partialUpdate(req, res, next) {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({
          status: 'error',
          message: 'ID должен быть числом'
        });
      }

      // Проверка существования фильма
      const existingMovie = await Movie.findById(id);
      if (!existingMovie) {
        return res.status(404).json({
          status: 'error',
          message: `Фильм с ID ${id} не найден`
        });
      }

      // Частичная валидация (только переданных полей)
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(422).json({
          status: 'error',
          message: 'Ошибка валидации',
          errors: errors.array()
        });
      }

      const movie = await Movie.partialUpdate(id, req.body);
      if (!movie) {
        return res.status(400).json({
          status: 'error',
          message: 'Нет данных для обновления'
        });
      }

      res.json({
        status: 'success',
        data: movie
      });
    } catch (error) {
      next(error);
    }
  },

  // DELETE /movies/:id
  async delete(req, res, next) {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({
          status: 'error',
          message: 'ID должен быть числом'
        });
      }

      const result = await Movie.delete(id);
      if (!result) {
        return res.status(404).json({
          status: 'error',
          message: `Фильм с ID ${id} не найден`
        });
      }

      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }
};

module.exports = movieController;