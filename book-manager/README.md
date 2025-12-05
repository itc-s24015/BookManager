# Book Manager

## 概要
Book Managerは、書籍の管理を行うためのアプリケーションです。このアプリケーションは、書籍の追加、取得、更新、削除を行うためのRESTful APIを提供します。

## プロジェクト構造
```
book-manager
├── src
│   ├── server.ts               # アプリケーションのエントリーポイント
│   ├── app.ts                  # アプリケーションの設定
│   ├── controllers             # コントローラー
│   │   └── booksController.ts   # 書籍コントローラー
│   ├── routes                  # ルーティング
│   │   └── books.ts            # 書籍ルート
│   ├── services                # サービス
│   │   └── bookService.ts      # 書籍サービス
│   ├── models                  # モデル
│   │   └── book.ts             # 書籍モデル
│   ├── repositories            # リポジトリ
│   │   └── bookRepository.ts    # 書籍リポジトリ
│   ├── middleware              # ミドルウェア
│   │   └── auth.ts             # 認証ミドルウェア
│   ├── utils                   # ユーティリティ
│   │   └── logger.ts           # ロギングユーティリティ
│   └── types                   # 型定義
│       └── index.ts            # カスタム型やインターフェース
├── prisma                       # Prisma関連
│   └── schema.prisma           # Prismaスキーマ
├── tests                        # テスト
│   └── books.test.ts           # 書籍機能のテスト
├── .env                         # 環境変数設定
├── package.json                 # npm設定
├── tsconfig.json               # TypeScript設定
├── jest.config.js              # Jest設定
├── .eslintrc.js                # ESLint設定
└── README.md                   # プロジェクトのドキュメント
```

## インストール
1. リポジトリをクローンします。
   ```
   git clone <repository-url>
   ```
2. 依存関係をインストールします。
   ```
   npm install
   ```
3. 環境変数を設定します。`.env`ファイルを編集して、データベース接続情報を入力してください。

## 使用方法
1. アプリケーションを起動します。
   ```
   npm start
   ```
2. APIエンドポイントにアクセスして、書籍の管理を行います。

## テスト
ユニットテストは`tests/books.test.ts`に含まれています。テストを実行するには、以下のコマンドを使用します。
```
npm test
```

## ライセンス
このプロジェクトはMITライセンスの下で提供されています。