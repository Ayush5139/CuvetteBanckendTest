const express = require('express');
const userOutes = require('./Routes/userroutes');
const bookRoutes = require('./Routes/bookRouter');
const { connectDB } = require('./config/db');
const { addBooks } = require('./Controller/bookController');

const testBooData = [
    {
        "title": "Atomic Habits",
        "author": "James Clear",
        "genre": "Self-Help",
        "price": 499,
        "inStock": true
    },
    {
        "title": "The Alchemist",
        "author": "Paulo Coelho",
        "genre": "Fiction",
        "price": 299,
        "inStock": true
    },
    {
        "title": "Rich Dad Poor Dad",
        "author": "Robert T. Kiyosaki",
        "genre": "Personal Finance",
        "price": 399,
        "inStock": true
    },
    {
        "title": "Clean Code",
        "author": "Robert C. Martin",
        "genre": "Programming",
        "price": 799,
        "inStock": true
    },
    {
        "title": "Sapiens",
        "author": "Yuval Noah Harari",
        "genre": "History",
        "price": 599,
        "inStock": false
    },
    {
        "title": "The Psychology of Money",
        "author": "Morgan Housel",
        "genre": "Finance",
        "price": 349,
        "inStock": true
    },
    {
        "title": "Deep Work",
        "author": "Cal Newport",
        "genre": "Productivity",
        "price": 429,
        "inStock": true
    },
    {
        "title": "The Pragmatic Programmer",
        "author": "Andrew Hunt, David Thomas",
        "genre": "Programming",
        "price": 899,
        "inStock": true
    },
    {
        "title": "Ikigai",
        "author": "Héctor García, Francesc Miralles",
        "genre": "Self-Help",
        "price": 259,
        "inStock": true
    },
    {
        "title": "1984",
        "author": "George Orwell",
        "genre": "Dystopian Fiction",
        "price": 199,
        "inStock": false
    },
    {
        "title": "To Kill a Mockingbird",
        "author": "Harper Lee",
        "genre": "Classic",
        "price": 349,
        "inStock": true
    },
    {
        "title": "Cracking the Coding Interview",
        "author": "Gayle Laakmann McDowell",
        "genre": "Programming",
        "price": 999,
        "inStock": true
    }
]
//  Already added in db 
const app = express();
require('dotenv').config();
const port = process.env.PORT || 5000;
console.log(`Server running on port: ${port}`);

app.use(express.json());
app.use('/api', userOutes);
app.use('/api', bookRoutes);

app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.listen(port, () => {
    connectDB();
    // addBooks();
    console.log(`Server is running at http://localhost:${port}`);
});
