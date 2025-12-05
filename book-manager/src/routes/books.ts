import { Router } from 'express';
import BooksController from '../controllers/booksController';

const router = Router();
const booksController = new BooksController();

// Define routes for books
router.get('/', booksController.getAllBooks.bind(booksController));
router.post('/', booksController.addBook.bind(booksController));
router.put('/:id', booksController.updateBook.bind(booksController));
router.delete('/:id', booksController.deleteBook.bind(booksController));

export default router;