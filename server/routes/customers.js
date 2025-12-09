const express = require('express');
const router = express.Router();

// Middleware: מוסיף req.db לכל בקשה
router.use((req, res, next) => {
  req.db = req.app.get('db');
  next();
});

//////////////////////////// הוספת לקוח חדש ///////////////////

router.post('/', async (req, res) => {
  try {
    const db = req.db;
    const { name, phone } = req.body;

    if (!name || !phone) {
      return res.status(400).json({ message: 'חסרים שדות' });
    }

    // בדיקה אם המספר קיים
    const [existing] = await db.query(
      'SELECT id FROM customers WHERE phone = ?',
      [phone]
    );

    if (existing.length > 0) {
      return res.status(409).json({ message: 'המספר כבר קיים במערכת' });
    }

    // הוספה לטבלה
    const [result] = await db.query(
      'INSERT INTO customers (name, phone) VALUES (?, ?)',
      [name, phone]
    );

    res.status(201).json({
      message: 'נשמר בהצלחה',
      id: result.insertId
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'שגיאה' });
  }
});

////////////////////////////// CSV /////////////////////////////////
router.get('/csv', async (req, res) => {
  try {
    const db = req.db;
    const { startDate, endDate } = req.query;

    const start = `${startDate} 00:00:00`;
    const end = `${endDate} 23:59:59`;

    const [rows] = await db.query(
      'SELECT id, name, phone, created_at FROM customers WHERE created_at BETWEEN ? AND ? ORDER BY created_at',
      [start, end]
    );

    const { createObjectCsvStringifier } = require('csv-writer');
    const csv = createObjectCsvStringifier({
      header: [
        { id: 'id', title: 'id' },
        { id: 'name', title: 'name' },
        { id: 'phone', title: 'phone' },
        { id: 'created_at', title: 'created_at' }
      ]
    });

    const header = csv.getHeaderString();
    const records = csv.stringifyRecords(rows);

    res.setHeader(
      'Content-Disposition',
      `attachment; filename=customers_${startDate}_to_${endDate}.csv`
    );
    res.set('Content-Type', 'text/csv; charset=utf-8');

    const BOM = '\ufeff';  ////////-> טיפול בגיבריש///////
    res.send(BOM + header + records);

    //res.send(header + records);

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'שגיאה' });
  }
});
/////////////////////////////////חיפוש לקחו על ידי שם///////////////////////////////
router.get('/search', async (req, res) => {
  const db = req.db;  
  const { name } = req.query;

  try {
    const [rows] = await db.query(
      'SELECT * FROM customers WHERE name = ?',
      [name]
    );

    if (rows.length === 0) {
      return res.status(404).json({ message: 'לקוח לא נמצא' });
    }

    res.json({ customer: rows[0] });

  } catch (err) {
    console.error(':שגיאה', err);
    res.status(500).json({ message: 'שגיאה בשרת', error: err.message });
  }
});

module.exports = router;
