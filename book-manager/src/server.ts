import express from 'express';
import { json } from 'body-parser';
import { router as booksRouter } from './routes/books';
import { logger } from './utils/logger';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(json());
app.use(logger);

// Routes
app.use('/api/books', booksRouter);

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});