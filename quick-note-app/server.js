const express = require('express');
const sqlite3 = require('sqlite3').verbose();

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static('public'));

const db = new sqlite3.Database('notes.db');

db.run(`
    CREATE TABLE IF NOT EXISTS notes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        content TEXT NOT NULL
    )
`);

app.get('/notes', (req, res) => {
    db.all("SELECT * FROM notes", [], (err, rows) => {
        if (err) {
            res.status(500).send(err.message);
        } else {
            res.json(rows);
        }
    });
});

app.post('/notes', (req, res) => {
    const content = req.body.content;

    db.run(
        "INSERT INTO notes(content) VALUES(?)",
        [content],
        function(err) {
            if (err) {
                res.status(500).send(err.message);
            } else {
                res.json({
                    id: this.lastID,
                    message: "Note saved"
                });
            }
        }
    );
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});