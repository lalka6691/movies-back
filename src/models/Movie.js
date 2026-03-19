const db = require('../config/database');

class Movie {
  // Создание таблицы фильмов
  static async createTable() {
    const query = `
      CREATE TABLE IF NOT EXISTS movies (
        id SERIAL PRIMARY KEY,
        title VARCHAR(200) NOT NULL,
        director VARCHAR(100) NOT NULL,
        release_year INTEGER NOT NULL CHECK (release_year >= 1888 AND release_year <= EXTRACT(YEAR FROM CURRENT_DATE) + 5),
        rating DECIMAL(3,1) CHECK (rating >= 0 AND rating <= 10),
        available BOOLEAN DEFAULT true,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `;
    await db.query(query);
  }

  static async findAll() {
    const query = 'SELECT * FROM movies ORDER BY id';
    const result = await db.query(query);
    return result.rows;
  }

  static async findById(id) {
    const query = 'SELECT * FROM movies WHERE id = $1';
    const result = await db.query(query, [id]);
    return result.rows[0];
  }

  static async create(movieData) {
    const { title, director, releaseYear, rating, available } = movieData;
    const query = `
      INSERT INTO movies (title, director, release_year, rating, available)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *
    `;
    const values = [title, director, releaseYear, rating, available];
    const result = await db.query(query, values);
    return result.rows[0];
  }

  static async update(id, movieData) {
    const { title, director, releaseYear, rating, available } = movieData;
    const query = `
      UPDATE movies 
      SET title = $1, director = $2, release_year = $3, rating = $4, available = $5,
          updated_at = CURRENT_TIMESTAMP
      WHERE id = $6
      RETURNING *
    `;
    const values = [title, director, releaseYear, rating, available, id];
    const result = await db.query(query, values);
    return result.rows[0];
  }

  static async partialUpdate(id, updates) {
    const setClause = [];
    const values = [];
    let paramIndex = 1;

    for (const [key, value] of Object.entries(updates)) {
      if (value !== undefined) {
        let dbField = key;
        // Преобразуем camelCase в snake_case для БД
        if (key === 'releaseYear') dbField = 'release_year';
        else if (key === 'createdAt' || key === 'updatedAt') continue;
        
        setClause.push(`${dbField} = $${paramIndex}`);
        values.push(value);
        paramIndex++;
      }
    }

    if (setClause.length === 0) return null;

    setClause.push(`updated_at = CURRENT_TIMESTAMP`);
    const query = `
      UPDATE movies 
      SET ${setClause.join(', ')}
      WHERE id = $${paramIndex}
      RETURNING *
    `;
    values.push(id);

    const result = await db.query(query, values);
    return result.rows[0];
  }

  static async delete(id) {
    const query = 'DELETE FROM movies WHERE id = $1 RETURNING id';
    const result = await db.query(query, [id]);
    return result.rows[0];
  }
}

module.exports = Movie;