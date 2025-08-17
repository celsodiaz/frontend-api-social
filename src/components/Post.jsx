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

  // Traer posts
  const fetchPosts = async () => {
    try {
      const res = await axios.get(`${API_BASE}/posts`);
      setPosts(res.data);
    } catch (error) {
      console.error(error.response?.data || error.message);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  // Crear un nuevo post
  const handleCreatePost = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`${API_BASE}/posts`, {
        title,
        content,
        authorId: user.id,
      });
      setMessage("Post creado ✅");
      setTitle("");
      setContent("");
      fetchPosts(); // actualizar la lista de posts
    } catch (error) {
      setMessage("Error al crear post ❌");
      console.error(error.response?.data || error.message);
    }
  };

  // Logout
  const handleLogout = () => {
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4">
      <div className="bg-white p-6 rounded shadow-md w-full max-w-lg">
        <h2 className="text-xl font-bold mb-4">Bienvenido, {user.username}</h2>
        <button
          onClick={handleLogout}
          className="mb-4 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
        >
          Cerrar sesión
        </button>

        {/* Formulario para crear post */}
        <h3 className="text-lg font-bold mb-2">Crear Post</h3>
        <form onSubmit={handleCreatePost} className="mb-4">
          <input
            type="text"
            placeholder="Título"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="border p-2 w-full mb-2 rounded"
            required
          />
          <textarea
            placeholder="Contenido"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="border p-2 w-full mb-2 rounded"
            required
          />
          <button
            type="submit"
            className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 w-full"
          >
            Crear Post
          </button>
        </form>
        {message && <p className="mt-2">{message}</p>}

        {/* Lista de posts */}
        <h3 className="text-lg font-bold mb-2">Posts:</h3>
        {posts.length === 0 ? (
          <p>No hay posts aún.</p>
        ) : (
          <pre className="bg-gray-100 p-2 rounded overflow-x-auto">
            {JSON.stringify(posts, null, 2)}
          </pre>
        )}
      </div>
    </div>
  );
}
