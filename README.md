# NJS_Book_Manager (期末課題)


## 技術スタック
- Express
- Prisma
- ~~MariaDB~~ PostgreSQL
- argon2
- Passport.js

## 変更点
- データベースをMariaDBからPostgreSQLに変更


## 実行
例としてpnpmを使用しています  
他のパッケージマネージャーを使用する場合は適宜読み替えてください
```
# 依存パッケージのインストール
pnpm install
# 付属のdockerとアプリケーションを使用して起動
pnpm run dev
# アプリケーションのみ起動
pnpm run dev:app
```



## 環境変数 (.env)
ルートディレクトリに.envファイルを作成し以下の内容を記述してください
```
# 必須変数▼
# 付属のdockerを使用する場合
DATABASE_URL="postgresql://book_manager:book_manager@localhost:5432/book_manager"
SHADOW_DATABASE_URL="postgresql://book_manager:book_manager@localhost:5432/_book_manager"

SESSION_SECRET="ランダムな文字列"


# 任意変数▼
# ポート
PORT=3000
# データベースを元にユーザー情報を更新する間隔(ms)
DB_SESSION_INTERVAL=0
# リクエストログをコンソールに表示するか
SHOW_REQUEST_LOG=true
# データベースエラーをコンソールに表示するか
SHOW_DB_ERRORS=true

# 書籍管理の設定
# ユーザーパスワードの最低文字数
APP_USER_PASS_MIN_LENGTH=8
# 貸出日数
APP_DUE_DAYS=7
```



## 参考
### passport-local
- [公式](https://www.passportjs.org/packages/passport-local/)
- [ブログ](https://torikasyu.com/?p=2171)
### prisma
- [model](https://www.prisma.io/docs/orm/prisma-schema/data-model/models)
- [config](https://www.prisma.io/docs/orm/reference/prisma-config-reference)
- [migrate](https://www.prisma.io/docs/orm/prisma-migrate/getting-started)
- [postgresql](https://www.prisma.io/docs/orm/overview/databases/postgresql)




## 進捗
```
⭕ POST   user/register
⭕ POST   user/login
⭕ GET    user/history
⭕ PUT    user/change
  
⭕ GET    book/list/:page
⭕ GET    book/detail/:isbn
⭕ POST   book/rental
⭕ PUT    book/return
  
⭕ POST   admin/author
⭕ PUT    admin/author
⭕ DELETE admin/author
  
⭕ POST   admin/publisher
⭕ PUT    admin/publisher
⭕ DELETE admin/publisher
  
⭕ POST   admin/book
⭕ PUT    admin/book
⭕ DELETE admin/book
  
⭕ GET    search/author
⭕ GET    search/publisher
```# BookManager
