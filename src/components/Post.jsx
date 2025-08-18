import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom"; 

const API_BASE = "https://social-api-production-7300.up.railway.app/api";

export default function Posts({ user }) {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [message, setMessage] = useState("");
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
      setTitle("");
      setContent("");
      setPosts([res.data, ...posts]);
    } catch (error) {
      console.error("Error al crear post:", error.response?.data || error.message);
      setMessage("❌ Error al crear post");
    }
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Bienvenido {user.username}</h2>
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
        >
          Cerrar sesión
        </button>
      </div>

      {/* Formulario para crear post */}
      <form onSubmit={handleCreatePost} className="mb-6 bg-white p-4 rounded shadow">
        <h3 className="text-lg font-semibold mb-3">Crear un nuevo post</h3>
        <input
          type="text"
          placeholder="Título"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border p-2 w-full mb-3 rounded"
          required
        />
        <textarea
          placeholder="Contenido"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="border p-2 w-full mb-3 rounded"
          required
        />
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Publicar
        </button>
        {message && <p className="mt-2">{message}</p>}
      </form>

      {/* Lista de posts */}
      <div>
        <h3 className="text-lg font-semibold mb-3">Posts recientes</h3>
        {posts.length === 0 ? (
          <p>No hay publicaciones todavía.</p>
        ) : (
          <ul>
            {posts.map((post) => (
              <li key={post.id} className="border p-3 mb-3 rounded bg-gray-50">
                <h4 className="font-bold">{post.title}</h4>
                <p>{post.content}</p>
                <p className="text-sm text-gray-500">Autor ID: {post.userId}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
