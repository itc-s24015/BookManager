import { PrismaClient } from '@prisma/client';
import { Book } from '../models/book';

const prisma = new PrismaClient();

export class BookRepository {
    async getAllBooks(): Promise<Book[]> {
        return await prisma.book.findMany();
    }

    async getBookById(id: number): Promise<Book | null> {
        return await prisma.book.findUnique({
            where: { id },
        });
    }

    async createBook(data: Omit<Book, 'id'>): Promise<Book> {
        return await prisma.book.create({
            data,
        });
    }

    async updateBook(id: number, data: Partial<Omit<Book, 'id'>>): Promise<Book | null> {
        return await prisma.book.update({
            where: { id },
            data,
        });
    }

    async deleteBook(id: number): Promise<Book | null> {
        return await prisma.book.delete({
            where: { id },
        });
    }
}