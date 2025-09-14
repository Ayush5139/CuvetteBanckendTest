require('dotenv').config();
const express = require("express");
const jwt = require("jsonwebtoken");
const { Book } = require('../models/Book');
const secretKey = process.env.JWT_SECRET;

const addBooks = async (req, res) => {
    try {
        const { title, author, genre, price, inStock } = req.body;
        const newBook = await Book.create({ title, author, genre, price, inStock });
        res.status(201).json({ message: "Book added successfully", book: newBook });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Something went wrong" });
    }
};

async function getBooks(req, res) {
    try {
        const allBooks = await Book.find();
        if (!allBooks || allBooks.length === 0) {
            return res.status(404).json({ message: "No books found" });
        }
        res.status(200).json({ books: allBooks });
    } catch (err) {
        res.status(500).json({ message: "Server error", error: err.message });
    }
}
async function getBooksById(req, res) {
    console.log(req.params.id);
    try {
        const allBooks = await Book.find({ _id: req.params.id });
        if (!allBooks || allBooks.length === 0) {
            return res.status(404).json({ message: "No books found" });
        }
        res.status(200).json({ books: allBooks });
    } catch (err) {
        res.status(500).json({ message: "Server error", error: err.message });
    }
}
async function deleteBook(req, res) {
    try {
        const response = await Book.findByIdAndDelete(req.params.id);
        if (!response) {
            return res.status(404).json({ message: "Cart item not found" });
        }

        res.status(200).json({
            message: "Cart item deleted successfully",
            deletedItem: response
        });
    } catch (err) {
        res.status(500).json({ message: "Server error", error: err.message });
    }

}

module.exports = { addBooks, getBooks, getBooksById, deleteBook };





