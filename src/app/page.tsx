"use client";

import { useEffect, useState } from "react";

type Post = {
  id: number;
  title: string;
  content: string | null;
  published: boolean;
  createdAt: string;
  author: {
    id: number;
    name: string;
  };
};

type User = {
  id: number;
  name: string;
  email: string;
};

export default function Home() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [authorId, setAuthorId] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const fetchPosts = async () => {
    const res = await fetch("/api/posts");
    setPosts(await res.json());
  };

  const fetchUsers = async () => {
    const res = await fetch("/api/users");
    setUsers(await res.json());
  };

  useEffect(() => {
    fetchPosts();
    fetchUsers();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const res = await fetch("/api/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content, authorId: Number(authorId) }),
      });

      if (res.ok) {
        setTitle("");
        setContent("");
        setAuthorId("");
        setMessage("投稿を作成しました");
        fetchPosts();
      } else {
        const error = await res.json();
        setMessage(`エラー: ${error.error}`);
      }
    } catch {
      setMessage("通信エラーが発生しました");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main style={{ maxWidth: 800, margin: "0 auto", padding: "2rem" }}>
      <h1 style={{ marginBottom: "0.5rem" }}>📝 Worktree Demo App</h1>
      <p style={{ color: "#666", marginBottom: "2rem" }}>
        git worktree + Docker Compose の記事デモ用アプリケーション
      </p>

      {/* 投稿作成フォーム */}
      <section
        style={{
          border: "1px solid #ddd",
          borderRadius: 8,
          padding: "1.5rem",
          marginBottom: "2rem",
        }}
      >
        <h2 style={{ marginBottom: "1rem" }}>新規投稿</h2>
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "0.75rem" }}>
            <label style={{ display: "block", marginBottom: "0.25rem", fontWeight: 600 }}>
              タイトル
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              style={{
                width: "100%",
                padding: "0.5rem",
                border: "1px solid #ccc",
                borderRadius: 4,
                fontSize: "1rem",
              }}
            />
          </div>
          <div style={{ marginBottom: "0.75rem" }}>
            <label style={{ display: "block", marginBottom: "0.25rem", fontWeight: 600 }}>
              内容
            </label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={3}
              style={{
                width: "100%",
                padding: "0.5rem",
                border: "1px solid #ccc",
                borderRadius: 4,
                fontSize: "1rem",
                resize: "vertical",
              }}
            />
          </div>
          <div style={{ marginBottom: "0.75rem" }}>
            <label style={{ display: "block", marginBottom: "0.25rem", fontWeight: 600 }}>
              著者
            </label>
            <select
              value={authorId}
              onChange={(e) => setAuthorId(e.target.value)}
              required
              style={{
                width: "100%",
                padding: "0.5rem",
                border: "1px solid #ccc",
                borderRadius: 4,
                fontSize: "1rem",
              }}
            >
              <option value="">選択してください</option>
              {users.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.name}
                </option>
              ))}
            </select>
          </div>
          <button
            type="submit"
            disabled={loading}
            style={{
              padding: "0.5rem 1.5rem",
              backgroundColor: "#0070f3",
              color: "#fff",
              border: "none",
              borderRadius: 4,
              fontSize: "1rem",
              cursor: loading ? "not-allowed" : "pointer",
              opacity: loading ? 0.6 : 1,
            }}
          >
            {loading ? "送信中..." : "投稿する"}
          </button>
          {message && (
            <p
              style={{
                marginTop: "0.5rem",
                color: message.startsWith("エラー") ? "red" : "green",
              }}
            >
              {message}
            </p>
          )}
        </form>
      </section>

      {/* 投稿一覧 */}
      <section
        style={{
          border: "1px solid #ddd",
          borderRadius: 8,
          padding: "1.5rem",
        }}
      >
        <h2 style={{ marginBottom: "1rem" }}>投稿一覧</h2>
        {posts.length === 0 ? (
          <p style={{ color: "#999" }}>投稿がまだありません</p>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {posts.map((post) => (
              <article
                key={post.id}
                style={{
                  border: "1px solid #eee",
                  borderRadius: 6,
                  padding: "1rem",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem" }}>
                  <h3 style={{ margin: 0 }}>{post.title}</h3>
                  <span
                    style={{
                      fontSize: "0.75rem",
                      padding: "0.1rem 0.5rem",
                      borderRadius: 12,
                      backgroundColor: post.published ? "#e6f4ea" : "#fef7e0",
                      color: post.published ? "#1e7e34" : "#856404",
                    }}
                  >
                    {post.published ? "公開" : "下書き"}
                  </span>
                </div>
                {post.content && (
                  <p style={{ color: "#555", marginBottom: "0.5rem" }}>{post.content}</p>
                )}
                <p style={{ fontSize: "0.85rem", color: "#999" }}>
                  {post.author.name} ・ {new Date(post.createdAt).toLocaleDateString("ja-JP")}
                </p>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
