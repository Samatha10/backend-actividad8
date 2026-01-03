const { Pool } = require('pg');

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "Inventario",
  password: "walther20",
  port: 5432
});


module.exports = pool;
