const dotenv = require('dotenv');

// Load environment variables from the nearest .env file if it exists.
dotenv.config();

const parseNumber = (value, fallback) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
};

const parseList = (value, fallback = []) => {
  if (!value) {
    return fallback;
  }

  return value
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
};

module.exports = {
  nodeEnv: process.env.NODE_ENV || 'development',
  server: {
    port: parseNumber(process.env.PORT, 3000),
    host: process.env.HOST || '0.0.0.0',
    corsOrigins: parseList(process.env.CORS_ORIGINS, ['http://localhost:5500', 'http://127.0.0.1:5500']),
  },
  database: {
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    name: process.env.DB_NAME || 'starsCafe',
    port: parseNumber(process.env.DB_PORT, 3306),
    connectionLimit: parseNumber(process.env.DB_CONNECTION_LIMIT, 10),
  },
};
