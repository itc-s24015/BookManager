export class Book {
    title: string;
    author: string;
    isbn: string;
    publishedDate: Date;

    constructor(title: string, author: string, isbn: string, publishedDate: Date) {
        this.title = title;
        this.author = author;
        this.isbn = isbn;
        this.publishedDate = publishedDate;
    }
}