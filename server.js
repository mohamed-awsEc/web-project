const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'supermarket'
});

app.get('/customers', (req, res) => {
    db.query('SELECT * FROM customers', (err, results) => {
        if (err) {
        return res.status(500).json('Error fetching customers:', err);
        } 
            res.json(results);
        }
    );
});

app.post('/customers', (req, res) => {
    const { name, email} = req.body;
     const  now = new Date;
 const sql = 'INSERT INTO customers (name, email, createdAt,upadtedAt ) VALUES (?, ?,?,?)';
    db.query(sql, [name, email, now, now], (err, results) => {
        if (err) {
        
            res.status(500).json({ error: 'Internal server error' });
        } else {
            res.status(201).json({ id: results.insertId, name, email, createsAt: now, updatedAt: now });
        }
    });
});

app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});