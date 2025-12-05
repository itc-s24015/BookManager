import { body } from 'express-validator';

export const createBookValidators = [
    body('title').isString().isLength({ min: 1 }).withMessage('title required'),
    body('author').optional().isString(),
    body('publishedAt').optional().isISO8601().toDate(),
];