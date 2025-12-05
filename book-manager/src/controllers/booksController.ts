export class BooksController {
    constructor(private bookService: BookService) {}

    async getAllBooks(req, res) {
        try {
            const books = await this.bookService.getAllBooks();
            res.status(200).json(books);
        } catch (error) {
            res.status(500).json({ message: 'Error retrieving books' });
        }
    }

    async getBookById(req, res) {
        const { id } = req.params;
        try {
            const book = await this.bookService.getBookById(id);
            if (book) {
                res.status(200).json(book);
            } else {
                res.status(404).json({ message: 'Book not found' });
            }
        } catch (error) {
            res.status(500).json({ message: 'Error retrieving book' });
        }
    }

    async addBook(req, res) {
        const newBook = req.body;
        try {
            const createdBook = await this.bookService.addBook(newBook);
            res.status(201).json(createdBook);
        } catch (error) {
            res.status(500).json({ message: 'Error adding book' });
        }
    }

    async updateBook(req, res) {
        const { id } = req.params;
        const updatedData = req.body;
        try {
            const updatedBook = await this.bookService.updateBook(id, updatedData);
            if (updatedBook) {
                res.status(200).json(updatedBook);
            } else {
                res.status(404).json({ message: 'Book not found' });
            }
        } catch (error) {
            res.status(500).json({ message: 'Error updating book' });
        }
    }

    async deleteBook(req, res) {
        const { id } = req.params;
        try {
            const deleted = await this.bookService.deleteBook(id);
            if (deleted) {
                res.status(204).send();
            } else {
                res.status(404).json({ message: 'Book not found' });
            }
        } catch (error) {
            res.status(500).json({ message: 'Error deleting book' });
        }
    }
}