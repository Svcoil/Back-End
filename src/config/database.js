require('dotenv').config();

const dialect = process.env.DB_DIALECT || 'postgres';
const config = {
  dialect,
  host: process.env.DB_HOST,
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  logging: false,
  define: {
    timestamps: true,
    underscored: true,
    underscoredAll: true,
  },
};

if (dialect === 'sqlite') {
  config.storage = process.env.DB_STORAGE || 'database.sqlite';
}

if (process.env.DB_PORT) {
  config.port = Number(process.env.DB_PORT);
}

module.exports = config;

