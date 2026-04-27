const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose'); 
require('dotenv').config();

const Book = require('./models/Book');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json()); 

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Lassanata Connect Una!"))
  .catch((err) => console.log("MongoDB awulak:", err));

 app.post('/api/books', async (req, res) => {
    try {
        // req.body kiyanne frontend eken evana data tika
        const { title, author, price } = req.body; 

        // Aluth pothak hadanawa
        const newBook = new Book({
            title: title,
            author: author,
            price: price
        });

        // Eka database ekata save karanawa
        await newBook.save(); 
        res.status(201).json({ message: "Potha lassanata save una!" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}); 

app.get('/', (req, res) => {
    res.send("Backend eka weda karanawa!");
});

// Server eka run karana port eka
const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});