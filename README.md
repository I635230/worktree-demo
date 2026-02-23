# Worktree Demo App

git worktree + Docker Compose の記事デモ用 Next.js アプリケーションです。

## 技術スタック

| 技術 | バージョン |
|------|-----------|
| Node.js | 20.11.1 (Alpine 3.19) |
| Next.js | 14.1.0 |
| React | 18.2.0 |
| TypeScript | 5.3.3 |
| PostgreSQL | 16.2 (Alpine 3.19) |
| Prisma | 5.10.2 |

## 前提条件

- **Docker Desktop** がインストールされていること
- **Git** がインストールされていること

## セットアップ手順

### 1. リポジトリをクローン

```bash
git clone <repository-url>
cd worktree-demo
```

### 2. 環境変数ファイルを作成

```bash
cp .env.example .env
```

> ⚠️ `.env` がないと `docker compose up` が失敗します。

### 3. 依存関係をインストール

```bash
docker compose run --rm app npm install
```

### 4. Prisma Client を生成

```bash
docker compose run --rm app npx prisma generate
```

### 5. 初回マイグレーションを作成

```bash
docker compose run --rm app npx prisma migrate dev --name init
```

### 6. アプリケーションを起動

```bash
docker compose up
```

### 7. アクセス

- **アプリケーション**: http://localhost:3000

---

## git worktree で並行開発する場合

### 通常の git worktree（手動セットアップが必要）

```bash
# worktree を作成
git worktree add ../worktree-a -b feature/a

# 新しい worktree に移動
cd ../worktree-a

# ❌ .env がない → 起動できない
# ❌ node_modules がない → 起動できない
# ❌ container_name が衝突する → 起動できない（メインが稼働中の場合）

# 手動で対処が必要
cp ../worktree-demo/.env .
npm install
docker compose down  # メイン側を停止するか container_name を変更
docker compose up
```

### gtr を使った場合（自動セットアップ）

```bash
# gtr で worktree を作成（.env コピー + npm install が自動で走る）
gtr new feature/a

# すぐに起動できる
cd ../feature-a   # worktree のパスは gtr の設定による
docker compose up
```

`.gtrconfig` の設定:

```ini
[copy]
include = .env

[hooks]
postCreate = npm install
```

---

## 補足: container_name の衝突問題

この `compose.yml` では `container_name` を固定しています。
そのため、メインの worktree でコンテナが動いている状態で別の worktree から `docker compose up` すると名前が衝突します。

**解決策:**

1. メイン側で `docker compose down` してから起動する
2. `compose.yml` の `container_name` を削除する（Docker Compose が自動命名）

---

## 日常の開発コマンド

```bash
# コンテナ起動（フォアグラウンド：ログが見える）
docker compose up

# コンテナ起動（バックグラウンド）
docker compose up -d

# コンテナ停止
docker compose down

# ログ確認
docker compose logs -f app

# コンテナに入る
docker compose exec app sh
```

## Prisma コマンド

```bash
# スキーマ変更後にマイグレーション作成
docker compose exec app npx prisma migrate dev --name <変更内容>

# Prisma Client 再生成
docker compose exec app npx prisma generate

# Prisma Studio（DBの GUI ビューア）
docker compose exec app npx prisma studio

# シード実行
docker compose exec app npx prisma db seed

# DB リセット
docker compose exec app npx prisma migrate reset
```
