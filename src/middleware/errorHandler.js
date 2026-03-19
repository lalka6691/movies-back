const errorHandler = (err, req, res, next) => {
  console.error(err.stack);

  // Ошибка 400 - некорректный JSON
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      status: 'error',
      message: 'Некорректный JSON в теле запроса'
    });
  }

  // Ошибка 405 - метод не поддерживается
  if (err.method && !err.route) {
    return res.status(405).json({
      status: 'error',
      message: `Метод ${err.method} не поддерживается для данного маршрута`
    });
  }

  // Ошибка базы данных
  if (err.code) {
    // PostgreSQL ошибки
    if (err.code === '23505') {
      return res.status(422).json({
        status: 'error',
        message: 'Нарушение уникальности данных'
      });
    }
    if (err.code === '23503') {
      return res.status(422).json({
        status: 'error',
        message: 'Нарушение внешнего ключа'
      });
    }
    if (err.code === '42P01') {
      return res.status(500).json({
        status: 'error',
        message: 'Ошибка сервера: таблица не найдена'
      });
    }
  }

  // Ошибка подключения к БД
  if (err.code === 'ECONNREFUSED') {
    return res.status(500).json({
      status: 'error',
      message: 'Ошибка подключения к базе данных'
    });
  }

  // По умолчанию 500
  res.status(500).json({
    status: 'error',
    message: 'Внутренняя ошибка сервера'
  });
};

module.exports = errorHandler;