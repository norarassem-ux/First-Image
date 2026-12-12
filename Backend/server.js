import express from "express";

const PORT = 3000;
const app = express();
app.use(express.json());

let nextId = 5;
let deletedId = []; // freed ids, reused (smallest first) by POST

let books = [
    { id: 1, title: "Hamlet", author: "Shakespear" },
    { id: 2, title: "Animal Farm", author: "George Orwell" },
    { id: 3, title: "1984", author: "George Orwell" },
    { id: 4, title: "A Tale of Two Cities", author: "Charles Dickens" },
];

// All Books
app.get("/books", (req, res) => {
    res.status(200).json(books); // returns [] when empty, never hangs
});

// One Book Only
app.get("/books/:id", (req, res) => {
    const id = Number(req.params.id);
    const book = books.find((b) => b.id === id);
    if (!book) {
        return res.status(404).json({ message: "Book not found!!" });
    }
    res.status(200).json(book);
});

// Create a book
app.post("/books", (req, res) => {
    const { title, author } = req.body || {};
    if (!title || !author) {
        return res.status(400).json({ message: "Both Title and Author must be given!!" });
    }

    // reuse the smallest freed id if there is one, otherwise take the next new id
    const id = deletedId.length > 0 ? deletedId.shift() : nextId++;
    const newBook = { id, title, author };

    books.push(newBook);
    books.sort((a, b) => a.id - b.id);
    res.status(201).json(newBook);
});

// Update a book
app.put("/books/:id", (req, res) => {
    const id = Number(req.params.id);
    const { title, author } = req.body || {};
    const book = books.find((b) => b.id === id);
    if (!book) {
        return res.status(404).json({ message: "Book not found!!" });
    }
    book.title = title ? title : book.title;
    book.author = author ? author : book.author;
    res.status(200).json(book);
});

// Delete a book
app.delete("/books/:id", (req, res) => {
    const id = Number(req.params.id);
    const index = books.findIndex((b) => b.id === id);
    if (index === -1) {
        return res.status(404).json({ message: "Book not found!!" });
    }

    books.splice(index, 1);
    deletedId.push(id);
    deletedId.sort((a, b) => a - b); // ids are numbers, so no a.id
    res.status(204).send();
});

app.listen(PORT, () => {
    console.log(`Server is running and listening on port ${PORT}`);
    console.log(`Base URL : http://localhost:${PORT}/books`);
});
