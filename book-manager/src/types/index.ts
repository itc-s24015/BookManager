export interface Book {
    id: number;
    title: string;
    author: string;
    isbn: string;
    publishedDate: Date;
    pages: number;
    language: string;
}

export interface CreateBookInput {
    title: string;
    author: string;
    isbn: string;
    publishedDate: Date;
    pages: number;
    language: string;
}

export interface UpdateBookInput {
    id: number;
    title?: string;
    author?: string;
    isbn?: string;
    publishedDate?: Date;
    pages?: number;
    language?: string;
}