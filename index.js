const express = require('express');
const app = express();
const mysql = require('mysql2');

app.use(express.urlencoded({extended: false}));
app.use(express.json());


const db = mysql.createConnection({
    host : "localhost",
    user : "root",
    password : "",
    database : "contacts_db"
});

db.connect((err) => {
    if(err) {
        console.log("Error Connection : " + err.stack);
        return;
    }
    console.log("MySQL Connected");
});

// Read All Contacts
app.get('/contacts', (req, res) => {
    db.query("SELECT * FROM contacts", (err, rows) => {
        if(err) return res.status(500).send(err);
        res.send(rows);
    });
});

// Create (Insert Data)
app.post('/contacts', (req, res) => {
    const { first_name, last_name, email, phone, address } = req.body;
    try {
        const queryText = 
            `
            INSERT INTO contacts (first_name, last_name, email, phone, address)
            VALUES (?, ?, ?, ?, ?)
            `;

        const values = [first_name, last_name, email, phone, address];
        console.log(values);

        db.query(queryText, values, (err, result) => {
            if(err) return res.status(500).send(`Error : ${err.message}`);
            res.status(201).send({
                message : "Contact Added",
                id : result.insertId
            });
        });
    
    } catch(err) {
        return res.status(500).send(`Error : ${err.message}`);
    }
});

// Read Single Record
app.get('/contacts/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const query = "SELECT * FROM contacts WHERE id=?";

    db.query(query, id, (err, rows) => {
        if(err) return res.status(500).send(err);

        if(rows.length === 0) return res.status(404).send({ message : "Contact Not Found" });

        res.send(rows);
    });
});

// Update Record
app.put('/contacts/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const { first_name, last_name, email, phone, address } = req.body;
    const values = [first_name, last_name, email, phone, address, id];
    const query = "Update contacts SET first_name = ?, last_name = ?, email = ?, phone = ?, address = ? WHERE id = ?";
    
    db.query(query, values, (err, result) => {
        if(err) return res.status(500).send(err);

        if(result.affectedRows === 0) return res.status(404).send({ message : "Contact Not Found" });

        res.send({ message: " Contact Updated" });
    });
});


// Delete Record
app.delete('/contacts/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const query = "DELETE FROM contacts WHERE id=?";
    
    db.query(query, id, (err, result) => {
        if(err) return res.status(500).send(err);

        if(result.affectedRows === 0) return res.status(404).send({ message : "Contact Not Found" });

        res.send({ message: " Contact Deleted" });
    });
});


app.get('/', (req, res) => {
    res.send('Home Page');
});


const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server started at http://localhost:${PORT}`);
});