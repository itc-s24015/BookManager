import request from 'supertest';
import app from '../src/app'; // アプリケーションのエントリーポイントをインポート
import { Book } from '../src/models/book'; // Bookモデルをインポート
import { BookRepository } from '../src/repositories/bookRepository'; // BookRepositoryをインポート

jest.mock('../src/repositories/bookRepository'); // BookRepositoryをモック

describe('Books API', () => {
  const bookRepository = new BookRepository();

  beforeEach(() => {
    jest.clearAllMocks(); // 各テストの前にモックをクリア
  });

  it('GET /books - すべての書籍を取得する', async () => {
    const books = [
      { id: 1, title: 'Book One', author: 'Author One', isbn: '1234567890' },
      { id: 2, title: 'Book Two', author: 'Author Two', isbn: '0987654321' },
    ];

    (bookRepository.getAllBooks as jest.Mock).mockResolvedValue(books); // モックの戻り値を設定

    const response = await request(app).get('/books'); // APIリクエストを送信

    expect(response.status).toBe(200); // ステータスコードを確認
    expect(response.body).toEqual(books); // レスポンスボディを確認
  });

  it('POST /books - 新しい書籍を追加する', async () => {
    const newBook = { title: 'New Book', author: 'New Author', isbn: '1111111111' };

    (bookRepository.addBook as jest.Mock).mockResolvedValue({ id: 3, ...newBook }); // モックの戻り値を設定

    const response = await request(app).post('/books').send(newBook); // APIリクエストを送信

    expect(response.status).toBe(201); // ステータスコードを確認
    expect(response.body).toEqual({ id: 3, ...newBook }); // レスポンスボディを確認
  });

  it('PUT /books/:id - 書籍を更新する', async () => {
    const updatedBook = { title: 'Updated Book', author: 'Updated Author', isbn: '2222222222' };
    const bookId = 1;

    (bookRepository.updateBook as jest.Mock).mockResolvedValue({ id: bookId, ...updatedBook }); // モックの戻り値を設定

    const response = await request(app).put(`/books/${bookId}`).send(updatedBook); // APIリクエストを送信

    expect(response.status).toBe(200); // ステータスコードを確認
    expect(response.body).toEqual({ id: bookId, ...updatedBook }); // レスポンスボディを確認
  });

  it('DELETE /books/:id - 書籍を削除する', async () => {
    const bookId = 1;

    (bookRepository.deleteBook as jest.Mock).mockResolvedValue(true); // モックの戻り値を設定

    const response = await request(app).delete(`/books/${bookId}`); // APIリクエストを送信

    expect(response.status).toBe(204); // ステータスコードを確認
  });
});