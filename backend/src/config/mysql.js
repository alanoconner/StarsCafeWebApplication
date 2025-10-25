const mysql = require('mysql2/promise');
const environment = require('./environment');

const pool = mysql.createPool({
  host: environment.database.host,
  user: environment.database.user,
  password: environment.database.password,
  database: environment.database.name,
  port: environment.database.port,
  waitForConnections: true,
  connectionLimit: environment.database.connectionLimit,
  queueLimit: 0,
  dateStrings: true,
});

module.exports = pool;
