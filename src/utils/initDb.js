const User = require('../models/User');
const Movie = require('../models/Movie');

async function initDatabase() {
  try {
    await User.createTable();
    await Movie.createTable();
    console.log('База данных инициализирована');
  } catch (error) {
    console.error('Ошибка инициализации БД:', error);
  }
}

module.exports = initDatabase;