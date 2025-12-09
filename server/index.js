require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');  

const customersRouter = require('./routes/customers');

const app = express();

app.use(cors());
app.use(express.json());

//////////////////////// חיבור למסד נתונים //////////////////
let db;

(async () => {
  try {
    db = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASS,
      database: process.env.DB_NAME,
    });

    console.log("connected");

    app.set('db', db);

  } catch (err) {
    console.error("connection failed:", err);
  }
})();

// Routes
app.use('/api/customers', customersRouter);


app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: 'Server error' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
