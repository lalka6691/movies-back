const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
});

async function testConnection() {
    try {
        const res = await pool.query('SELECT NOW()');
        console.log('✅ Подключение к БД успешно!');
        console.log('Время сервера:', res.rows[0].now);
        
        const users = await pool.query('SELECT * FROM users');
        console.log('👥 Пользователи:', users.rows.length);
        
        const movies = await pool.query('SELECT * FROM movies');
        console.log('🎬 Фильмы:', movies.rows.length);
        console.log('📽️ Список фильмов:', movies.rows.map(m => m.title).join(', '));
        
    } catch (err) {
        console.error('❌ Ошибка подключения к БД:', err.message);
    } finally {
        await pool.end();
    }
}

testConnection();