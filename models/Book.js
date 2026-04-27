const mongoose = require('mongoose');

// Pothaka thiyenna ona details (Schema eka) api methana kiyanawa
const bookSchema = new mongoose.Schema({
    title: { 
        type: String, 
        required: true // Meka nathiwa pothak save karanna baha
    },
    author: { 
        type: String, 
        required: true 
    },
    price: { 
        type: Number, // Mila kiyanne ilakkam nisa 'Number' danna
        required: true 
    }
});

// Me 'Book' kiyana nama thama api server.js eke use karanne
module.exports = mongoose.model('Book', bookSchema);