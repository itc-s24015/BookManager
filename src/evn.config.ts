const {
    DATABASE_URL, SESSION_SECRET,
    //--------------------------------------------------------
    REDIS_URL, PORT, SHOW_REQUEST_LOG, SHOW_DB_ERRORS, DB_SESSION_INTERVAL,
    //--------------------------------------------------------
    APP_USER_PASS_MIN_LENGTH, APP_DUE_DAYS
} = process.env;

// 必須環境変数のチェック
if (!DATABASE_URL) throw new Error("ENV: DATABASE_URL が定義されていません。");
if (!SESSION_SECRET) throw new Error("ENV: SESSION_SECRET が定義されていません。");

// 任意環境変数のチェック
if (!PORT) console.warn("ENV: PORT が定義されていません。デフォルトの 3000 を使用します。");
if (!DB_SESSION_INTERVAL) console.warn("ENV: DB_SESSION_INTERVAL が定義されていません。デフォルトの 0 を使用します。");
if (!SHOW_REQUEST_LOG) console.warn("ENV: SHOW_REQUEST_LOG が定義されていません。デフォルトの false を使用します。");
if (!SHOW_DB_ERRORS) console.warn("ENV: SHOW_DB_ERRORS が定義されていません。デフォルトの false を使用します。");
if (!APP_USER_PASS_MIN_LENGTH) console.warn("ENV: APP_USER_PASS_MIN_LENGTH が定義されていません。デフォルトの 8 を使用します。");
if (!APP_DUE_DAYS) console.warn("ENV: APP_DUE_DAYS が定義されていません。デフォルトの 7 を使用します.");

export const env_config = {


    /** データベース接続URL */
    DATABASE_URL,
    /** セッションシークレット */
    SESSION_SECRET,

    //--------------------------------------------------------

    
    
    /** Redis接続URL */
    REDIS_URL,
    
    /** サーバーセッションID */
    SERVER_SESSION: crypto.randomUUID(),

    /** サーバーポート番号 */
    PORT: PORT ? Number(PORT) : 3000,

    /** リクエストログをコンソールに表示するか */
    SHOW_REQUEST_LOG: SHOW_REQUEST_LOG === "true",

    /** データベースエラーをコンソールに表示するか */
    SHOW_DB_ERRORS: SHOW_DB_ERRORS === "true",

    /** データベースセッションの有効期限（ミリ秒） */
    DB_SESSION_INTERVAL: DB_SESSION_INTERVAL ? Number(DB_SESSION_INTERVAL) : 0, // デフォルト0




    //--------------------------------------------------------

    /** ユーザーパスワードの最低文字数 */
    APP_USER_PASS_MIN_LENGTH: APP_USER_PASS_MIN_LENGTH ? Number(APP_USER_PASS_MIN_LENGTH) : 8,
    /** 返却期限（日数） */
    APP_DUE_DAYS: APP_DUE_DAYS ? Number(APP_DUE_DAYS) : 7,


}