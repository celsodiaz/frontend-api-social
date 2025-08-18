import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../css/Posts.css";

const API_BASE = "https://social-api-production-7300.up.railway.app/api";

export default function Posts({ user }) {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [message, setMessage] = useState("");
  const [colormsg, setColormsg] = useState("");
  const navigate = useNavigate();

  //  Función de logout
  const handleLogout = () => {
    localStorage.removeItem("user"); // eliminar user
    navigate("/login"); // redirigir al login
  };

  // Traer posts al entrar
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await axios.get(`${API_BASE}/posts`);
        setPosts(res.data);
      } catch (error) {
        console.error("Error al traer posts:", error.response?.data || error.message);
      }
    };
    fetchPosts();
  }, [user]);

  // Crear nuevo post
  const handleCreatePost = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        `${API_BASE}/posts`,
        { title, content },
        {
          headers: {
            Authorization: `Bearer ${user.token}`,
            "Content-Type": "application/json",
          },
        }
      );
      setMessage("✅ Post creado con éxito");
      setColormsg(true);
      setTitle("");
      setContent("");
      setPosts([res.data, ...posts]);
      // ✅ Borrar mensaje después de 5 segundos
      setTimeout(() => {
        setMessage("");
      }, 5000);
    } catch (error) {
      console.error("Error al crear post:", error.response?.data || error.message);
      setColormsg(false);
      setMessage("❌ Error al crear post");
      setTimeout(() => {
      setMessage("");
    }, 5000);
    }
  };

   return (
    <div className="posts-container">
      <h2 className="text-xl font-bold">Bienvenido {user.username}</h2>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2>Crear Post</h2>
        <button
          onClick={handleLogout}
          style={{
            padding: "8px 12px",
            borderRadius: "6px",
            border: "none",
            backgroundColor: "#dc3545",
            color: "#fff",
            cursor: "pointer",
            fontSize: "14px",
          }}
        >
          Logout
        </button>
      </div>

      <form onSubmit={handleCreatePost} className="post-form">
        <input
          type="text"
          placeholder="Título"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <textarea
          placeholder="Contenido"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
        />

        <button type="submit">Crear Post</button>
      </form>

      {message && (
        <div className={`message ${colormsg ? "success" : "error"}`}>
          {message}
        </div>
      )}

      <div className="posts-list">
        <h3>Posts</h3>
        {posts.length === 0 && <p>No hay posts disponibles.</p>}

        {posts.map((post) => (
          <div key={post.id} className="post-item">
            <p className="author">Autor: {post.author?.username || "Desconocido"}</p>
            <h4>Titulo: {post.title}</h4>
            <p>Descripcion: {post.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
