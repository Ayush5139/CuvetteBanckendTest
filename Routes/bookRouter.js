const { addBooks, getBooks, getBooksById, deleteBook } = require("../Controller/bookController")
const authMiddleware = require("../middleware/authMiddleware")

const route = require("express").Router()

route.post("/books",authMiddleware,addBooks)
route.get("/books",getBooks)
route.get("/books/:id",getBooksById)
route.delete("/books/:id",authMiddleware,getBooks)
route.put("/books/:id",authMiddleware,deleteBook)

module.exports = route