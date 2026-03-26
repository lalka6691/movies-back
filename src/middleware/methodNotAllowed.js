const methodNotAllowed = (allowedMethods) => {
  return (req, res, next) => {
    if (!allowedMethods.includes(req.method)) {
      return res.status(405).json({
        status: 'error',
        message: `Метод ${req.method} не поддерживается. Доступные методы: ${allowedMethods.join(', ')}`,
        allowedMethods: allowedMethods
      });
    }
    next();
  };
};

module.exports = methodNotAllowed;