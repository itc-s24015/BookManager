import express from 'express';
import bodyParser from 'body-parser';
import booksRouter from './routes/books';
import { authMiddleware } from './middleware/auth';

const app = express();

// Middleware
app.use(bodyParser.json());
app.use(authMiddleware);

// Routes
app.use('/api/books', booksRouter);

export default app;